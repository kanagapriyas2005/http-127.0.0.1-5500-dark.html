from flask import Flask

app = Flask(__name__)

@app.route('/')
def home():
    return "Welcome to the Home Page!"

@app.route('/about')
def about():
    return "This is the About Page."

@app.route('/contact')
def contact():
    return "Contact us at: contact@example.com"

@app.route('/services')
def services():
    return "Here are our Services."

@app.route('/help')
def help_page():
    return "This is the Help Page. How can we assist you?"

if __name__ == '__main__':
    app.run(debug=True)
