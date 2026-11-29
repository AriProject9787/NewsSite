# Grand-Leakage -- News Portal

Grand-Leakage is a web-based news portal for displaying news articles
and allowing registered users to sign in and publish articles. The
homepage uses Firebase Authentication for publisher accounts and
Firebase Realtime Database to retrieve news content.

## Features

-   **News feed:** Loads published articles from the Firebase Realtime
    Database `news` node.
-   **News categories:** Filter articles by Politics, Sports,
    Technology, Business, Entertainment, Health, Science, World, Local,
    and Other.
-   **Pagination:** Displays up to six articles per page, with Previous
    and Next controls.
-   **Article details:** Links each news item to `news-article.html`,
    passing the article title as a URL query parameter.
-   **Publisher accounts:** Create an account and sign in with an email
    address and password using Firebase Authentication.
-   **Publish access control:** The homepage directs signed-in users to
    `upload.html` to publish; unauthenticated users are prompted to sign
    in.
-   **Publisher information:** Displays the publisher name (or email
    fallback) and optional contact details with each article.
-   **Responsive-ready layout:** Uses a viewport meta tag and a separate
    stylesheet (`style.css`).
-   **Social link:** Includes an Instagram link.

## Technology Stack

-   HTML5
-   CSS3
-   JavaScript (ES modules)
-   Firebase JavaScript SDK 10.7.1:
    -   Firebase App
    -   Firebase Authentication
    -   Firebase Realtime Database
    -   Firebase Analytics
-   Ionicons 7.1.0

## Project Pages and Assets

The homepage references the following project files and paths:

  -----------------------------------------------------------------------
  File or path                        Purpose
  ----------------------------------- -----------------------------------
  `index.html`                        Main news feed, category filter,
                                      pagination, and authentication
                                      interface

  `style.css`                         Main page styling

  `login1.js`                         Additional login/interface behavior

  `upload.html`                       Publisher page opened after
                                      successful sign-in

  `news-article.html`                 Article details page

  `terms.html`                        Terms and privacy information

  `images/back9.jpg`                  Fallback image used when an article
                                      has no image or its image fails to
                                      load
  -----------------------------------------------------------------------

Keep these files and paths consistent with the references in the HTML.
The exact contents and behavior of the additional pages/scripts are not
described in the supplied homepage source.

## Getting Started

### 1. Download or clone the project

If the project is hosted in a Git repository:

``` bash
git clone <YOUR_REPOSITORY_URL>
cd <YOUR_PROJECT_FOLDER>
```

Alternatively, download the project files and open the project folder.

### 2. Configure Firebase

The homepage initializes a Firebase project using a configuration object
in its JavaScript module. To use your own Firebase project:

1.  Create a project in the [Firebase
    Console](https://console.firebase.google.com/).
2.  Register a Web App in the Firebase project.
3.  Copy its web app configuration into the `firebaseConfig` object in
    `index.html`.
4.  Enable **Email/Password** under Firebase Authentication sign-in
    providers.
5.  Create a **Realtime Database**.
6.  Configure the database rules to allow only the access required by
    your application.

The supplied homepage reads articles from the Realtime Database path:

``` text
news
```

The homepage expects article records with fields such as:

  Field              Use
  ------------------ -----------------------------------------------
  `Title`            Article headline
  `Subject`          Category name used by the category filter
  `Content`          Article summary/content shown on the homepage
  `Datetime`         Date or time label
  `ImgUrl`           Article image URL
  `PublisherName`    Publisher display name
  `PublisherEmail`   Fallback publisher identity
  `ContactDetail`    Optional publisher contact information

The category filter compares `Subject` with the selected category, so
use the category names shown in the homepage filter.

> **Security note:** A Firebase web configuration/API key is included in
> client-side code by design; it is not a substitute for database
> security. Configure Firebase Authentication, Realtime Database
> Security Rules, and any required authorization checks carefully. Do
> not put service-account credentials or private secrets in frontend
> files. The homepage UI checks whether a user is signed in before
> navigating to the publishing page, but database rules must
> independently enforce who can create, update, or delete articles.

### 3. Run the website locally

Because the page uses JavaScript ES modules, run it through a local
development server rather than relying on opening the HTML file
directly.

For example, with Python installed:

``` bash
python -m http.server 8000
```

Then open:

``` text
http://localhost:8000
```

Run the command from the project directory. You can also use an editor
extension or another static local web server.

## How It Works

1.  The homepage initializes Firebase.
2.  Firebase Authentication checks the current sign-in state and updates
    the navigation controls.
3.  The page reads the `news` node from Firebase Realtime Database.
4.  Retrieved articles are displayed in the news feed.
5.  Readers can filter articles by category and move between pages.
6.  Selecting an article opens `news-article.html` with its title
    URL-encoded in the query string.
7.  A visitor can create an account or sign in. After successful
    sign-in, the homepage redirects to `upload.html`.
8.  Selecting **Publish Article** while signed out opens the login
    prompt.

## Deployment

This is a static frontend and can be hosted on a static web hosting
service. Before deployment:

-   Upload all referenced HTML, CSS, JavaScript, and image files while
    preserving their folder structure.
-   Add the deployed domain to Firebase Authentication's authorized
    domains.
-   Verify the Realtime Database URL and security rules.
-   Test registration, sign-in, sign-out, article loading, category
    filtering, pagination, and article links on the deployed site.
-   Ensure the publishing page validates and authorizes writes on the
    backend through Firebase security rules.

## Troubleshooting

-   **News does not load:** Check the browser console, network
    connection, Firebase configuration, database URL, and read
    permissions for the `news` node.
-   **Sign-in or registration fails:** Confirm that Email/Password
    authentication is enabled and review the Firebase error shown by the
    page.
-   **Publishing page does not open:** Confirm that the user is signed
    in and that `upload.html` exists at the expected path.
-   **Images are missing:** Check each `ImgUrl` and confirm that
    `images/back9.jpg` exists as the fallback image.
-   **Article links fail:** Confirm that `news-article.html` exists and
    can read the `title` query parameter.

## Contributing

1.  Fork the repository.
2.  Create a feature branch.
3.  Make and test your changes.
4.  Submit a pull request with a clear description.

## License

No license information was included in the supplied project source. Add
a `LICENSE` file and update this section before distributing or reusing
the project.

------------------------------------------------------------------------

**Grand-Leakage News Portal** --- Stay Ahead with Real-Time Global
Headlines & In-Depth Reporting.
