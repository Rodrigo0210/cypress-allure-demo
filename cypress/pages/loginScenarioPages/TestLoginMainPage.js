//define constants
const loginButton = '#submit';
const usernameField = '#username';
const passwordField = '#password';
const errorMessage = '#error';

class TestLoginMainPage {
    fillUsername(username) {
        cy.get(usernameField).type(username);
    }

    fillPassword(password) {
        cy.get(passwordField).type(password);
    }

    clickLoginButton() {
        cy.get(loginButton).click();
    }

    validateErrorMessage(msg){
        cy.get(errorMessage).should('have.text', msg);
    }
}

export default TestLoginMainPage;