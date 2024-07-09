# MONITORIZAÇÃO DE UM MONUMENTO COM APOIO DE UM DIGITAL TWIN

Welcome to Digital Twin FEUP/BUILT_CoLAB! This web application allows you to import models in IFC format, visualise the data they contain and connect to a database. This README provides an overview of the project, installation instructions, usage and other relevant information.

## Description
The Digital Twin Application is the basis for creating digital twins. Through an intuitive web interface, users can import models in IFC (Industry Foundation Classes) format and visualise the data contained in them. In addition, the application allows users to connect to a database to store and retrieve information related to the models.

## Functionalities
1. IFC Model Import: Allows users to import IFC files into the application.
2. Model Visualisation: Displays imported models and associated data interactively.
3. Database Connection: Integration with a database to store and manage model data.

## Technologies used
Frontend: HTML, CSS, JavaScript
Backend: Node.js
Database: InfluxDB
Other libraries/tools: 
1. https://github.com/ThatOpen/engine_components
2. https://github.com/influxdata/influxdb-client-js

## Prerequisites
Before starting the installation, make sure you have the following requirements met:

[Prerequisite 1, Node.js installed]
[Prerequisite 2, change the url token and org in the .env file]
[Prerequisite 3, add the sensor family to the 3d model created]
[Prerequisite 4, change the properties according to the queries made in the database]
[Prerequisite 5, export the model in IFC format]
there is an example created of what the final model should look like, go to public and download the Saobento.ifc file, in that same folder you'll find the sensor families created in revit.

## Installation
To install the application, follow the steps below:

1. Clone the repository:
    ```sh
    git clone https://github.com/Emanuelf2001/Digital_Twin_FEUP_BUILT_CoLAB.git
    ```
2. Navigate to the project directory:
    ```sh
    cd my-application
    ```
3. Install the dependencies:
    ```sh
    npm install
    ```

## To start
To start the application, use the following command:
```sh
npm run dev
```

## How to use
To use the application:

Open your browser and go to http://localhost:3000.
Import an IFC file via the user interface.
Visualise and interact with the imported model.
Select the sensor, define the time range and if you want the refresh time
then submit and get your data 

## Contributions
Contributions are welcome! Follow the steps below to contribute:

1. Fork the project.
2. Create a new branch for your feature: git checkout -b my-feature.
3. Commit your changes: git commit -m 'Add my feature'.
4. Push to the original branch: git push origin my-feature.
5. Open a Pull Request.
