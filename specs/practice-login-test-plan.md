# Practice Login Test Plan

## Application Overview

A public practice login page at https://practicetestautomation.com/practice-test-login/ provides username and password fields, a Submit button, documented credentials (student / Password123), and inline error messages. Valid login navigates to a success page with a Log out link that returns to the login page.

## Test Scenarios

### 1. Practice Login

**Seed:** `tests/seed.spec.ts`

#### 1.1. Successful login displays confirmation and logout

**File:** `tests/login/practice-login-positive.spec.ts`

**Steps:**
  1. Open the practice login page.
    - expect: The page displays the Test login heading, Username and Password fields, and Submit button.
  2. Enter username student and password Password123, then submit.
    - expect: The browser navigates to a URL containing /logged-in-successfully/.
    - expect: The page displays Logged In Successfully and a Log out link.

#### 1.2. Invalid username shows the username error

**File:** `tests/login/practice-login-invalid-username.spec.ts`

**Steps:**
  1. Open the practice login page.
    - expect: The login form is displayed.
  2. Enter username incorrectUser and password Password123, then submit.
    - expect: The browser remains on the login page.
    - expect: The exact error Your username is invalid! is displayed.

#### 1.3. Invalid password shows the password error

**File:** `tests/login/practice-login-invalid-password.spec.ts`

**Steps:**
  1. Open the practice login page.
    - expect: The login form is displayed.
  2. Enter username student and password incorrectPassword, then submit.
    - expect: The browser remains on the login page.
    - expect: The exact error Your password is invalid! is displayed.

#### 1.4. Logging out returns to the login page

**File:** `tests/login/practice-login-logout.spec.ts`

**Steps:**
  1. Log in with username student and password Password123.
    - expect: The successful login page is displayed with a Log out link.
  2. Select Log out.
    - expect: The browser returns to the practice login page.
    - expect: The Test login heading and login form are displayed.
