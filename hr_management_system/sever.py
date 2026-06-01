from flask import Flask, request, redirect, send_from_directory
import json
import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
FRONTEND_DIR = os.path.join(BASE_DIR, "hrms_ui")

app = Flask(__name__)

USER_DATA_FILE = 'users.json'

# Load or create user data
if os.path.exists(USER_DATA_FILE):
    with open(USER_DATA_FILE, 'r') as f:
        users = json.load(f)
else:
    users = {}

@app.route('/')
def index():
    return send_from_directory(FRONTEND_DIR, 'index.html')


@app.route('/<path:filename>')
def frontend_assets(filename):
    return send_from_directory(FRONTEND_DIR, filename)

@app.route('/login', methods=['POST'])
def login():
    username = request.form['username']
    password = request.form['password']
    if username in users and users[username]['password'] == password:
        return f"Welcome {username}!"
    return "Invalid credentials"

@app.route('/register', methods=['POST'])
def register():
    username = request.form['username']
    password = request.form['password']
    if username in users:
        return "Username already exists!"
    users[username] = {'password': password}
    with open(USER_DATA_FILE, 'w') as f:
        json.dump(users, f)
    return redirect('/')

@app.route('/forgot', methods=['POST'])
def forgot():
    username = request.form['username']
    new_password = request.form['new_password']
    if username in users:
        users[username]['password'] = new_password
        with open(USER_DATA_FILE, 'w') as f:
            json.dump(users, f)
        return "Password reset successfully!"
    return "Username not found!"

if __name__ == '__main__':
    app.run(debug=True)
