# MONITORIZAÇÃO DE UM MONUMENTO COM APOIO DE UM DIGITAL TWIN

Welcome to Digital Twin FEUP/BUILT_CoLAB

**🎉 STATUS: FULLY FUNCTIONAL & DEPLOYMENT READY**

This project is a **Digital Twin** designed for monitoring monuments, allowing users to import IFC models, visualize them in 3D, and connect to an InfluxDB database for sensor data analysis.

**✅ Key Features Working:**
- ✅ IFC file loading and 3D visualization
- ✅ Interactive 3D navigation and clipping
- ✅ Sensor data integration with InfluxDB
- ✅ Cross-platform setup (Windows/macOS/Linux)
- ✅ Automated setup scripts

This web application allows you to import models in IFC format, visualise the data they contain and connect to a database. This README provides an overview of the project, installation instructions, usage and other relevant information.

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

1. **Node.js** (version 18 or higher) - Download from https://nodejs.org/
2. **Git** (for cloning the repository)
3. **InfluxDB credentials** (optional, for sensor data functionality)
4. **Windows PowerShell execution policy** configured (see setup instructions)

## Quick Setup (Recommended)

For automated setup, use one of these scripts after cloning:

**PowerShell (Recommended):**
```powershell
.\setup.ps1
```

**Command Prompt:**
```cmd
setup.bat
```

## Manual Installation & Setup

### Step 1: Clone the Repository
```sh
git clone https://github.com/Emanuelf2001/Digital_Twin_FEUP_BUILT_CoLAB.git
cd Digital_Twin_FEUP_BUILT_CoLAB
```

### Step 2: Fix PowerShell Execution Policy (Windows Only)
If you're on Windows and encounter PowerShell script execution errors:

```powershell
# Run this command in PowerShell as Administrator
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser -Force
```

**Alternative**: Use Command Prompt instead of PowerShell for npm commands.

### Step 3: Install Dependencies
```sh
# Install packages with legacy peer deps to resolve version conflicts
npm install --legacy-peer-deps

# If you encounter WASM callback errors, ensure correct versions:
npm install three@0.160.1 web-ifc@0.0.54 --legacy-peer-deps
```

**✅ WORKING CONFIGURATION**: The application requires these exact versions:
- `three@0.160.1` (critical - do not update)
- `web-ifc@0.0.54` (critical - do not update)  
- `@thatopen/components@2.0.19`
- `@thatopen/components-front@2.0.18`
- `@thatopen/fragments@2.0.9`
- `@thatopen/ui@2.0.8`

**Note**: These versions are locked in package.json to prevent breaking updates.

### Step 4: Configure Environment Variables
Update the `.env` file with your InfluxDB credentials:
```env
REACT_APP_API_URL=your_influxdb_url
REACT_APP_API_TOKEN=your_influxdb_token
REACT_APP_ORG=your_influxdb_organization
```

**Note**: The application will work without InfluxDB configuration, but sensor data features will be disabled.

### Step 5: Start the Application
```sh
npm run dev
```

The application will be available at: **http://localhost:5000**

## How to Use

### Basic Usage:
1. **Open Application**: Navigate to http://localhost:5000 in your browser
2. **Load IFC Model**: 
   - Click the "Load IFC" button in the IFC panel
   - Select an IFC file (sample: `Public/Saobento.ifc`)
   - The 3D model will appear in the viewer
3. **Navigate the 3D View**:
   - **Rotate**: Left mouse drag
   - **Pan**: Right mouse drag or middle mouse
   - **Zoom**: Mouse wheel
4. **Create Clipping Planes**: Double-click to create, Delete/Backspace to remove
5. **Select Objects**: Click on 3D elements to view properties

### Sensor Data Visualization:
1. **Select a Sensor**: Click on sensor objects in the 3D model
2. **Configure Dashboard**: 
   - Enable "Dashboard" in the menu
   - Select time range (Last Hour, Day, Week, etc.)
   - Choose refresh rate if needed
3. **Submit Query**: Click "Submit" to fetch and display sensor data

### Troubleshooting:
- **IFC Loading Issues**: Ensure the file is a valid IFC format
- **WASM Errors**: Refresh the browser if you see WebAssembly errors
- **Database Errors**: Check your InfluxDB credentials in `.env`
- **PowerShell Issues**: Use Command Prompt or fix execution policy 

## Known Issues & Solutions

### Common Problems:

1. **PowerShell Script Execution Error**
   ```
   Solution: Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser -Force
   ```

2. **Dependency Version Conflicts**
   ```
   Solution: Use --legacy-peer-deps flag when installing
   ```

3. **WASM Callback Errors (callbacks.shift is not a function)**
   ```
   Solution: Install exact library versions:
   npm install three@0.160.1 web-ifc@0.0.54 --legacy-peer-deps
   ```

4. **Web-IFC Worker Syntax Errors (Unexpected token '<')**
   ```
   Solution: Copy web-ifc worker files to Public directory:
   copy "node_modules\web-ifc\web-ifc-mt.worker.js" "Public\"
   copy "node_modules\web-ifc\*.wasm" "Public\"
   copy "node_modules\web-ifc\web-ifc-api.js" "Public\"
   ```

5. **Web-IFC Overload Resolution Failed**
   ```
   Solution: Restart dev server and check console for "IFC Loader setup completed"
   If issues persist, the fallback configuration will activate automatically
   ```

6. **Port Already in Use**
   ```
   Solution: The app will automatically try ports 5000, 5001, 5002, etc.
   ```

## Project Structure
```
├── Public/
│   ├── Saobento.ifc          # Sample IFC file
│   └── Sensor Family/        # Revit sensor families
├── src/
│   ├── Components/
│   │   ├── Scene.jsx         # Main 3D scene component
│   │   └── G.jsx            # Graph/chart component
│   ├── Packages/            # ThatOpen components
│   └── Styles/              # CSS files
├── .env                     # Environment variables
├── package.json            # Dependencies
└── vite.config.js          # Build configuration
```

## Contributions
Contributions are welcome! Follow the steps below to contribute:

1. Fork the project
2. Create a new branch: `git checkout -b my-feature`
3. Commit your changes: `git commit -m 'Add my feature'`
4. Push to the branch: `git push origin my-feature`
5. Open a Pull Request

## License
This project is part of the Digital Twin FEUP/BUILT_CoLAB initiative.
