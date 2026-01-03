const logoutButton = 'a[href="https://practicetestautomation.com/practice-test-login/"]';
const SuccessMessage = '.post-title';
const WelcomeMessage = '#loop-container > div > article > div.post-content > p.has-text-align-center > strong';

class LoggedInPage {
    validateSuccessfulLogin(){
        cy.get(SuccessMessage).should('have.text', 'Logged In Successfully');
        cy.get(WelcomeMessage).should('contain.text', 'Congratulations student. You successfully logged in!');
    }

    validateLogOutButtonVisible(){
        cy.get(logoutButton).should('be.visible');
    }

}

export default LoggedInPage;