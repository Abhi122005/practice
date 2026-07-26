# Fact Sample Pages

This workspace contains two simple sample web pages built with HTML, CSS, and JavaScript.

## Projects

### `select_pet`
- A simple pet selector.
- The page updates the displayed image when the user chooses a different pet from the dropdown.
- Open `select_pet/index.html` in a browser to view it.

### `answerthequestion`
- A quiz page that asks for the capital of India.
- The result is shown after the user clicks the Submit button.
- Open `answerthequestion/index.html` in a browser to view it.

### `add_user`
- A form page for adding a user with name, email, working status, and gender.
- It validates required fields and sends the user data to an API endpoint on submit.
- Open `add_user/index.html` in a browser to view it.

## Usage

To run either page, open the folder in a browser or use a simple static server.

### Open directly
1. Open `select_pet/index.html` in your browser.
2. Open `answerthequestion/index.html` in your browser.

### Optional: use a local server
If you have Python installed, run one of these commands from the workspace root:

```bash
# Python 3
python -m http.server 8000
```

Then visit:
- `http://localhost:8000/select_pet/index.html`
- `http://localhost:8000/answerthequestion/index.html`
