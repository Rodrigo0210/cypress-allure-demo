/// <reference types="cypress" />

//importing the Page Object Model class
import TestLoginMainPage from "../../pages/loginScenarioPages/TestLoginMainPage"
import LoggedInPage from "../../pages/loginScenarioPages/loggedInpage";

//creating an object of the imported class
const loginPage = new TestLoginMainPage();
const loggedInPage = new LoggedInPage();

describe('Practice Login Scenarios', function() {
  //defining user variable
  let user

  //define error messages
  const invalidUsernameMsg = 'Your username is invalid!';
  const invalidPasswordMsg = 'Your password is invalid!';

  //load fixture data before each test
  beforeEach(() => {
    cy.fixture('loginUsersData').then((data) => {
      user = data
    })
  })

  it('Test case 1: Positive LogIn test', function(){
    //get username and password from fixture file
    let username = user.validUser.username;
    let password = user.validUser.password;

    cy.visit('/')
    loginPage.fillUsername(username);
    loginPage.fillPassword(password);
    loginPage.clickLoginButton();

    //vaidate URL after login
    cy.url().should('eq', 'https://practicetestautomation.com/logged-in-successfully/');
    
    //validate successful login messages and button visibility
    loggedInPage.validateSuccessfulLogin();
    loggedInPage.validateLogOutButtonVisible();
  });

  it('Test case 2: Negative username test', function(){
    //get username and password from fixture file
    let username = user.invalidUser.username;
    let password = user.invalidUser.password;

    cy.visit('/')
    loginPage.fillUsername(username);
    loginPage.fillPassword(password);
    loginPage.clickLoginButton();

    //validate error message for invalid username
    loginPage.validateErrorMessage(invalidUsernameMsg);

  });

    it('Test case 3: Negative password test', function(){
    //get username and password from fixture file
    let username = user.invalidPasswordUser.username;
    let password = user.invalidPasswordUser.password;

    cy.visit('/')
    loginPage.fillUsername(username);
    loginPage.fillPassword(password);
    loginPage.clickLoginButton();

    //validate error message for invalid password
    loginPage.validateErrorMessage(invalidPasswordMsg);

  });

})