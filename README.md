# WEB103 Project 4 - *DIY Delight*

Submitted by: **Carol Wang**

About this web app: **A custom car builder that lets users choose an exterior color, interior style, wheel package, and engine. The car preview updates live with each selection, the total price recalculates dynamically, and incompatible combos (Hybrid + Off-Road wheels) are blocked with an error message. Saved builds can be viewed, edited, and deleted from the garage list or detail page.**

Time spent: **X** hours

## Required Features

The following **required** functionality is completed:

- [x] **The web app uses React to display data from the API.**
- [x] **The web app is connected to a PostgreSQL database, with an appropriately structured `CustomItem` table.**
  - [ ] **NOTE: Your walkthrough added to the README must include a view of your Render dashboard demonstrating that your Postgres database is available**
  - [x] **NOTE: Your walkthrough added to the README must include a demonstration of your table contents. Use the psql command `SELECT * FROM custom_cars;` to display your table contents.**
- [x] **Users can view **multiple** features of the `CustomItem` (e.g. car) they can customize (e.g. wheels, exterior, etc.)**
- [x] **Each customizable feature has multiple options to choose from (e.g. exterior could be red, blue, black, etc.)**
- [x] **On selecting each option, the displayed visual icon for the `CustomItem` updates to match the option the user chose.**
- [x] **The price of the `CustomItem` changes dynamically as different options are selected AND the app displays the total price of all features.**
- [x] **The visual interface changes in response to at least one customizable feature.**
- [x] **The user can submit their choices to save the item to the list of created `CustomItem`s.**
- [x] **If a user submits a feature combo that is impossible, they should receive an appropriate error message and the item should not be saved to the database.**
- [x] **Users can view a list of all submitted `CustomItem`s.**
- [x] **Users can edit a submitted `CustomItem` from the list view of submitted `CustomItem`s.**
- [x] **Users can delete a submitted `CustomItem` from the list view of submitted `CustomItem`s.**
- [x] **Users can update or delete `CustomItem`s that have been created from the detail page.**

The following **optional** features are implemented:

- [ ] Selecting particular options prevents incompatible options from being selected even before form submission

The following **additional** features are implemented:

- [ ] List anything else that you added to improve the site's functionality!

## Video Walkthrough

Here's a walkthrough of implemented required features:

<img src='./screen_record.gif' title='Video Walkthrough' width='' alt='Video Walkthrough' />


https://image.online-convert.com/convert-to-gif
https://gifyu.com/


## Setup Instructions

### Prerequisites
- Node.js installed
- A Render PostgreSQL database (credentials go in `server/.env`)

### 1. Configure the database
Open `server/.env` and fill in your Render connection values:
```
PGUSER=""
PGPASSWORD=""
PGHOST=""
PGPORT=5432
PGDATABASE=""
```

### 2. Install dependencies, create tables, and seed data
```bash
cd server && npm install && npm run reset
cd ../client && npm install
```

> `npm run reset` drops and recreates the `custom_cars` table and inserts two sample rows. Run it once after connecting your database.

### 3. Run the app (two terminals)

**Terminal 1 — backend**
```bash
cd server && npm run dev
```

**Terminal 2 — frontend**
```bash
cd client && npm run dev
```

The frontend runs at `http://localhost:5173` and proxies `/api` requests to the backend at `http://localhost:3001`.

## Notes

Describe any challenges encountered while building the app or any additional context you'd like to add.

## License

Copyright [yyyy] [name of copyright owner]

Licensed under the Apache License, Version 2.0 (the "License"); you may not use this file except in compliance with the License. You may obtain a copy of the License at

> http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software distributed under the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the License for the specific language governing permissions and limitations under the License.
