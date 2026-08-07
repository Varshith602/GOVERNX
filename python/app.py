"""
============================================
GOVERNX - Cloud Security Compliance Platform
Flask Backend Application
============================================
"""

import os
import sqlite3
from datetime import datetime
from functools import wraps
from flask import Flask, render_template, request, redirect, url_for, flash, session, jsonify, send_from_directory, Response

# ===== Application Setup =====
app = Flask(__name__, 
            static_folder='../static',
            template_folder='../templates')

# Secret key for session management
app.secret_key = os.environ.get('SECRET_KEY', 'governx-secret-key-2026')

# Database configuration
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATABASE = os.path.join(BASE_DIR, 'database.db')

# ===== Database Helper Functions =====
def get_db():
    """Get database connection"""
    conn = sqlite3.connect(DATABASE)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    """Initialize database with tables"""
    conn = get_db()
    cursor = conn.cursor()
    
    # Create users table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL UNIQUE,
            password TEXT NOT NULL,
            organization TEXT,
            role TEXT DEFAULT 'user',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    
    # Create contact_messages table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS contact_messages (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            company TEXT,
            subject TEXT,
            message TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    
    # Create newsletter_subscribers table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS newsletter_subscribers (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            email TEXT NOT NULL UNIQUE,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    
    # Create scan_results table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS scan_results (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            resource_name TEXT NOT NULL,
            provider TEXT NOT NULL,
            severity TEXT NOT NULL,
            status TEXT DEFAULT 'Open',
            nist_function TEXT,
            description TEXT,
            scanned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    
    # Insert sample scan results if table is empty
    cursor.execute('SELECT COUNT(*) FROM scan_results')
    if cursor.fetchone()[0] == 0:
        sample_results = [
            ('prod-db-01', 'AWS', 'Critical', 'Open', 'Protect', 'Database has encryption disabled'),
            ('web-app-sg', 'AWS', 'High', 'In Progress', 'Protect', 'Security group allows unrestricted access'),
            ('data-bucket', 'Azure', 'Critical', 'Open', 'Protect', 'Storage bucket is publicly accessible'),
            ('app-server-02', 'GCP', 'Medium', 'Resolved', 'Detect', 'Outdated OS image detected'),
            ('iam-role-admin', 'AWS', 'High', 'In Progress', 'Identify', 'IAM role has excessive permissions'),
            ('api-gateway', 'Azure', 'Low', 'Passed', 'Detect', 'API gateway configuration is secure'),
        ]
        cursor.executemany('''
            INSERT INTO scan_results (resource_name, provider, severity, status, nist_function, description)
            VALUES (?, ?, ?, ?, ?, ?)
        ''', sample_results)
    
    conn.commit()
    conn.close()

# Initialize database on startup
init_db()

# ===== Authentication Decorator =====
def login_required(f):
    """Decorator to require login for protected routes"""
    @wraps(f)
    def decorated_function(*args, **kwargs):
        if 'user_id' not in session:
            flash('Please login to access this page.', 'warning')
            return redirect(url_for('login'))
        return f(*args, **kwargs)
    return decorated_function

# ===== Routes =====

# Home page
@app.route('/')
def index():
    """Render the home page"""
    return render_template('index.html')

# About page
@app.route('/about')
def about():
    """Render the about page"""
    return render_template('about.html')

# Features page
@app.route('/features')
def features():
    """Render the features page"""
    return render_template('features.html')

# Dashboard page
@app.route('/dashboard')
@login_required
def dashboard():
    """Render the dashboard page"""
    conn = get_db()
    
    # Get scan results from database
    scan_results = conn.execute('SELECT * FROM scan_results ORDER BY scanned_at DESC').fetchall()
    
    # Get statistics
    total_resources = conn.execute('SELECT COUNT(*) FROM scan_results').fetchone()[0]
    critical_issues = conn.execute("SELECT COUNT(*) FROM scan_results WHERE severity = 'Critical' AND status = 'Open'").fetchone()[0]
    
    conn.close()
    
    return render_template('dashboard.html', 
                         scan_results=scan_results,
                         total_resources=total_resources,
                         critical_issues=critical_issues)

# Contact page
@app.route('/contact', methods=['GET', 'POST'])
def contact():
    """Render contact page and handle form submissions"""
    if request.method == 'POST':
        name = request.form.get('name', '').strip()
        email = request.form.get('email', '').strip()
        company = request.form.get('company', '').strip()
        subject = request.form.get('subject', '').strip()
        message = request.form.get('message', '').strip()
        
        # Validate required fields
        if not name or not email or not message:
            flash('Please fill in all required fields.', 'error')
            return redirect(url_for('contact'))
        
        # Save message to database
        try:
            conn = get_db()
            conn.execute('''
                INSERT INTO contact_messages (name, email, company, subject, message)
                VALUES (?, ?, ?, ?, ?)
            ''', (name, email, company, subject, message))
            conn.commit()
            conn.close()
            flash('Your message has been sent successfully! We will get back to you soon.', 'success')
        except Exception as e:
            flash('An error occurred while sending your message. Please try again.', 'error')
            print(f"Error saving contact message: {e}")
        
        return redirect(url_for('contact'))
    
    return render_template('contact.html')

# Login page
@app.route('/login', methods=['GET', 'POST'])
def login():
    """Handle user login"""
    if request.method == 'POST':
        email = request.form.get('email', '').strip()
        password = request.form.get('password', '').strip()
        
        if not email or not password:
            flash('Please enter both email and password.', 'error')
            return redirect(url_for('login'))
        
        conn = get_db()
        user = conn.execute('SELECT * FROM users WHERE email = ? AND password = ?', 
                          (email, password)).fetchone()
        conn.close()
        
        if user:
            session['user_id'] = user['id']
            session['user_name'] = user['name']
            session['user_email'] = user['email']
            session['user_role'] = user['role']
            flash(f'Welcome back, {user["name"]}!', 'success')
            return redirect(url_for('dashboard'))
        else:
            flash('Invalid email or password. Please try again.', 'error')
            return redirect(url_for('login'))
    
    return render_template('login.html')

# Register page
@app.route('/register', methods=['GET', 'POST'])
def register():
    """Handle user registration"""
    if request.method == 'POST':
        name = request.form.get('name', '').strip()
        email = request.form.get('email', '').strip()
        password = request.form.get('password', '').strip()
        confirm_password = request.form.get('confirm_password', '').strip()
        organization = request.form.get('organization', '').strip()
        
        # Validate required fields
        if not name or not email or not password or not organization:
            flash('Please fill in all required fields.', 'error')
            return redirect(url_for('register'))
        
        # Validate password match
        if password != confirm_password:
            flash('Passwords do not match.', 'error')
            return redirect(url_for('register'))
        
        # Validate password length
        if len(password) < 6:
            flash('Password must be at least 6 characters long.', 'error')
            return redirect(url_for('register'))
        
        # Check if user already exists
        conn = get_db()
        existing_user = conn.execute('SELECT * FROM users WHERE email = ?', (email,)).fetchone()
        
        if existing_user:
            conn.close()
            flash('An account with this email already exists. Please login.', 'error')
            return redirect(url_for('register'))
        
        # Create new user
        try:
            conn.execute('''
                INSERT INTO users (name, email, password, organization)
                VALUES (?, ?, ?, ?)
            ''', (name, email, password, organization))
            conn.commit()
            conn.close()
            flash('Account created successfully! Please login.', 'success')
            return redirect(url_for('login'))
        except Exception as e:
            conn.close()
            flash('An error occurred during registration. Please try again.', 'error')
            print(f"Error creating user: {e}")
            return redirect(url_for('register'))
    
    return render_template('register.html')

# Logout
@app.route('/logout')
def logout():
    """Handle user logout"""
    session.clear()
    flash('You have been logged out successfully.', 'success')
    return redirect(url_for('index'))

# Newsletter subscription
@app.route('/subscribe', methods=['POST'])
def subscribe():
    """Handle newsletter subscription"""
    email = request.form.get('email', '').strip()
    
    if not email:
        return jsonify({'success': False, 'message': 'Email is required'}), 400
    
    try:
        conn = get_db()
        conn.execute('INSERT OR IGNORE INTO newsletter_subscribers (email) VALUES (?)', (email,))
        conn.commit()
        conn.close()
        return jsonify({'success': True, 'message': 'Subscribed successfully!'})
    except Exception as e:
        print(f"Error subscribing: {e}")
        return jsonify({'success': False, 'message': 'An error occurred'}), 500

# API endpoint for scan results
@app.route('/api/scan-results')
def api_scan_results():
    """API endpoint to get scan results"""
    conn = get_db()
    results = conn.execute('SELECT * FROM scan_results ORDER BY scanned_at DESC').fetchall()
    conn.close()
    
    return jsonify([dict(row) for row in results])

# API endpoint for dashboard statistics
@app.route('/api/dashboard-stats')
def api_dashboard_stats():
    """API endpoint to get dashboard statistics"""
    conn = get_db()
    
    total_resources = conn.execute('SELECT COUNT(*) FROM scan_results').fetchone()[0]
    critical = conn.execute("SELECT COUNT(*) FROM scan_results WHERE severity = 'Critical'").fetchone()[0]
    high = conn.execute("SELECT COUNT(*) FROM scan_results WHERE severity = 'High'").fetchone()[0]
    medium = conn.execute("SELECT COUNT(*) FROM scan_results WHERE severity = 'Medium'").fetchone()[0]
    low = conn.execute("SELECT COUNT(*) FROM scan_results WHERE severity = 'Low'").fetchone()[0]
    open_issues = conn.execute("SELECT COUNT(*) FROM scan_results WHERE status = 'Open'").fetchone()[0]
    resolved = conn.execute("SELECT COUNT(*) FROM scan_results WHERE status = 'Resolved'").fetchone()[0]
    
    conn.close()
    
    return jsonify({
        'total_resources': total_resources,
        'critical': critical,
        'high': high,
        'medium': medium,
        'low': low,
        'open_issues': open_issues,
        'resolved': resolved,
        'compliance_score': 72,
        'risk_score': 28
    })

# Download security report
@app.route('/download-report')
def download_report():
    """Generate and download security compliance report"""
    report_format = request.args.get('format', 'csv').lower()
    
    conn = get_db()
    scan_results = conn.execute('SELECT * FROM scan_results ORDER BY scanned_at DESC').fetchall()
    stats = conn.execute('''
        SELECT 
            COUNT(*) as total,
            SUM(CASE WHEN severity = 'Critical' THEN 1 ELSE 0 END) as critical,
            SUM(CASE WHEN severity = 'High' THEN 1 ELSE 0 END) as high,
            SUM(CASE WHEN severity = 'Medium' THEN 1 ELSE 0 END) as medium,
            SUM(CASE WHEN severity = 'Low' THEN 1 ELSE 0 END) as low,
            SUM(CASE WHEN status = 'Open' THEN 1 ELSE 0 END) as open_issues,
            SUM(CASE WHEN status = 'Resolved' THEN 1 ELSE 0 END) as resolved
        FROM scan_results
    ''').fetchone()
    conn.close()
    
    timestamp = datetime.now().strftime('%Y%m%d-%H%M%S')
    
    if report_format == 'json':
        import json
        report_data = {
            'report_title': 'GovernX Security Compliance Report',
            'generated_at': datetime.now().isoformat(),
            'summary': {
                'total_resources': stats['total'],
                'critical_issues': stats['critical'],
                'high_issues': stats['high'],
                'medium_issues': stats['medium'],
                'low_issues': stats['low'],
                'open_issues': stats['open_issues'],
                'resolved_issues': stats['resolved'],
                'compliance_score': '72%',
                'risk_score': '28%'
            },
            'scan_results': [dict(row) for row in scan_results]
        }
        output = json.dumps(report_data, indent=2, default=str)
        mimetype = 'application/json'
        extension = 'json'
    else:
        from io import StringIO
        import csv
        
        output = StringIO()
        writer = csv.writer(output)
        
        writer.writerow(['GovernX Security Compliance Report'])
        writer.writerow(['Generated:', datetime.now().strftime('%Y-%m-%d %H:%M:%S')])
        writer.writerow([])
        
        writer.writerow(['Summary Statistics'])
        writer.writerow(['Total Resources Scanned', stats['total']])
        writer.writerow(['Critical Issues', stats['critical']])
        writer.writerow(['High Issues', stats['high']])
        writer.writerow(['Medium Issues', stats['medium']])
        writer.writerow(['Low Issues', stats['low']])
        writer.writerow(['Open Issues', stats['open_issues']])
        writer.writerow(['Resolved Issues', stats['resolved']])
        writer.writerow(['Compliance Score', '72%'])
        writer.writerow(['Risk Score', '28%'])
        writer.writerow([])
        
        writer.writerow(['Scan Results'])
        writer.writerow(['Resource Name', 'Provider', 'Severity', 'Status', 'NIST Function', 'Description', 'Scanned At'])
        for row in scan_results:
            writer.writerow([
                row['resource_name'],
                row['provider'],
                row['severity'],
                row['status'],
                row['nist_function'] or '',
                row['description'] or '',
                row['scanned_at']
            ])
        
        output = output.getvalue()
        mimetype = 'text/csv'
        extension = 'csv'
    
    return Response(
        output,
        mimetype=mimetype,
        headers={'Content-Disposition': f'attachment;filename=governx-security-report-{timestamp}.{extension}'}
    )

# Serve static files (CSS, JS)
@app.route('/css/<path:filename>')
def serve_css(filename):
    """Serve CSS files"""
    return send_from_directory('../css', filename)

@app.route('/js/<path:filename>')
def serve_js(filename):
    """Serve JavaScript files"""
    return send_from_directory('../js', filename)

# Serve HTML pages from root directory
@app.route('/index.html')
def serve_index():
    """Serve index.html"""
    return send_from_directory('..', 'index.html')

@app.route('/about.html')
def serve_about():
    """Serve about.html"""
    return send_from_directory('..', 'about.html')

@app.route('/features.html')
def serve_features():
    """Serve features.html"""
    return send_from_directory('..', 'features.html')

@app.route('/dashboard.html')
def serve_dashboard():
    """Serve dashboard.html"""
    return send_from_directory('..', 'dashboard.html')

@app.route('/contact.html')
def serve_contact():
    """Serve contact.html"""
    return send_from_directory('..', 'contact.html')

@app.route('/login.html')
def serve_login():
    """Serve login.html"""
    return send_from_directory('..', 'login.html')

@app.route('/register.html')
def serve_register():
    """Serve register.html"""
    return send_from_directory('..', 'register.html')

@app.route('/404.html')
def serve_404():
    """Serve 404.html"""
    return send_from_directory('..', '404.html')

# 404 error handler
@app.errorhandler(404)
def not_found(error):
    """Custom 404 error page"""
    return render_template('404.html'), 404

# ===== Main Entry Point =====
if __name__ == '__main__':
    # Create templates directory if it doesn't exist
    templates_dir = os.path.join(BASE_DIR, '..', 'templates')
    os.makedirs(templates_dir, exist_ok=True)
    
    # Run the Flask application
    app.run(debug=True, host='0.0.0.0', port=5000)