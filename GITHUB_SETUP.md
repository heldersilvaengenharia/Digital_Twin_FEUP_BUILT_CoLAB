# 🚀 Quick Start Guide - Digital Twin FEUP/BUILT_CoLAB

**Status: ✅ FULLY FUNCTIONAL & READY TO USE**

## One-Command Setup

### Windows (PowerShell - Recommended):
```powershell
git clone https://github.com/YOUR_USERNAME/Digital_Twin_FEUP_BUILT_CoLAB.git
cd Digital_Twin_FEUP_BUILT_CoLAB
.\setup.ps1
npm run dev
```

### Windows (Command Prompt):
```cmd
git clone https://github.com/YOUR_USERNAME/Digital_Twin_FEUP_BUILT_CoLAB.git
cd Digital_Twin_FEUP_BUILT_CoLAB
setup.bat
npm run dev
```

### macOS/Linux:
```bash
git clone https://github.com/YOUR_USERNAME/Digital_Twin_FEUP_BUILT_CoLAB.git
cd Digital_Twin_FEUP_BUILT_CoLAB
npm install --legacy-peer-deps
npm run dev
```

## What You Get

- **🏗️ 3D IFC Model Viewer**: Load and visualize building models
- **📊 Sensor Data Dashboard**: Connect to InfluxDB for real-time monitoring  
- **✂️ Interactive Tools**: Clipping planes, object selection, navigation
- **🔧 Automated Setup**: Scripts handle all configuration automatically

## First Steps

1. **Open**: http://localhost:5000
2. **Load Sample Model**: Click "Load IFC" → Select `Public/Saobento.ifc`
3. **Navigate**: Mouse to rotate/pan/zoom the 3D view
4. **Explore**: Try clipping planes (double-click) and object selection

## Need Help?

- **Full Documentation**: See [README.md](README.md)
- **Troubleshooting**: See [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)
- **Issues**: Check console for error messages

## Requirements

- **Node.js 18+**: Download from https://nodejs.org/
- **Modern Browser**: Chrome, Firefox, Safari, Edge
- **Optional**: InfluxDB credentials for sensor data features

---

**🎉 That's it! The application should work on the first try.**
