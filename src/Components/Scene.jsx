import React, { useEffect, useState } from 'react';
import * as THREE from 'three';
import * as BUI from '@thatopen/ui';
import * as OBC from '@thatopen/components';
import * as CUI from '../Packages/obc/src/components';
import * as OBF from '@thatopen/components-front';
import Graf from './G.jsx';
import Plotly from 'plotly.js-dist/plotly';

import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';


const WorldComponent = () => {
  const [showGraf, setShowGraf] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false);
  const [cont, setCont] = useState(0);
  const [optionChangeTR, setOptionChangeTR] = useState('');
  const [optionChangeRR, setOptionChangeRR] = useState('');
  const [refreshTime, setRefreshTime] = useState('');

  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');

  const [localization, setLocalization] = useState(null);
  const [sensorName, setSensorName] = useState(null); 
  const [name, setName] = useState(null);
  const [field, setField] = useState(null);
  const [temp, setTemp] = useState('T_00');
  const [numberOfProperties, setNumberOfProperties] = useState(null);

  useEffect(() => {
    //Scene
    const container = document.getElementById('container');
    const components = new OBC.Components();
    const worlds = components.get(OBC.Worlds);
    const world = worlds.create(OBC.SimpleScene, OBC.SimpleCamera, OBC.SimpleRenderer);
    world.scene = new OBC.SimpleScene(components);
    world.renderer = new OBC.SimpleRenderer(components, container);
    world.camera = new OBC.SimpleCamera(components);
    components.init();
    world.scene.three.background = null;
    world.scene.setup();
    //Grid
    const grids = components.get(OBC.Grids);
    grids.create(world);

    //Menu
    BUI.Manager.init();
    //IFCLOADER
    async function setupModelsList() {
      const ifcLoader = components.get(OBC.IfcLoader);
      
      // FORCE single-threaded mode - completely disable workers
      ifcLoader.settings.wasm = {
        path: "Public/",
        absolute: false
      };
      
      // Completely disable all multi-threading and worker features
      ifcLoader.settings.webIfc = {
        COORDINATE_TO_ORIGIN: true,
        USE_FAST_BOOLS: false,
        OPTIMIZE_PROFILES: false
      };
      
      // Override any worker-related settings
      if (ifcLoader.settings.worker) {
        ifcLoader.settings.worker = false;
      }
      
      // Force single-threaded mode
      Object.defineProperty(ifcLoader.settings, 'useWorkers', {
        value: false,
        writable: false
      });
      
      try {
        console.log("Attempting IFC Loader setup with single-threaded configuration...");
        await ifcLoader.setup();
        console.log("✅ IFC Loader setup completed successfully (single-threaded)");
      } catch (error) {
        console.error("❌ IFC Loader setup failed:", error);
        
        // Last resort: try to continue without proper setup
        console.warn("⚠️ Continuing without IFC loader setup - manual loading may still work");
      }
      
      const fragmentsManager = components.get(OBC.FragmentsManager);
      
      // Set up the event listener for when models are loaded
      fragmentsManager.onFragmentsLoaded.add(async (model) => {
        world.scene.three.add(model);
        const indexer = components.get(OBC.IfcRelationsIndexer);
        await indexer.process(model);
        world.meshes.add(model);
        highlighter();
      });
    };

    setupModelsList();
    
    const [modelsList] = CUI.tables.modelsList({ components });
    const [loadIfcBtn] = CUI.buttons.loadIfc({ components });

    //IFC-Properties
    const [propertiesTable, updatePropertiesTable] = CUI.tables.elementProperties({
      components,
      fragmentIdMap: {},
    });
    propertiesTable.preserveStructureOnFilter = true;
    propertiesTable.indentationInText = false;

    //highlighter
    function highlighter(){
      const highlighter = components.get(OBF.Highlighter);
      highlighter.setup({world});
      highlighter.events.select.onHighlight.add((fragmentIdMap) => {
      updatePropertiesTable({ fragmentIdMap });
        setTimeout(() => {
          if (propertiesTable.data[0].children.length === 3) {
            const Var = propertiesTable.data[0].children[1].children[0].children.length;
            setNumberOfProperties(propertiesTable.data[0].children[1].children[0].children.length);
           switch (Var){
            case 7:
              setSensorName([propertiesTable.data[0].children[1].children[0].children[0].data.Value,propertiesTable.data[0].children[1].children[0].children[1].data.Value,propertiesTable.data[0].children[1].children[0].children[2].data.Value]);
              setLocalization(propertiesTable.data[0].children[1].children[0].children[3].data.Value);
              setName(propertiesTable.data[0].children[1].children[0].children[4].data.Value);
              setField(propertiesTable.data[0].children[1].children[0].children[5].data.Value);
              setTemp(propertiesTable.data[0].children[1].children[0].children[6].data.Value);
              break; 
            case 6:
              setSensorName([propertiesTable.data[0].children[1].children[0].children[0].data.Value,propertiesTable.data[0].children[1].children[0].children[1].data.Value]);
              setLocalization(propertiesTable.data[0].children[1].children[0].children[2].data.Value);
              setName(propertiesTable.data[0].children[1].children[0].children[3].data.Value);
              setField(propertiesTable.data[0].children[1].children[0].children[4].data.Value);
              setTemp(propertiesTable.data[0].children[1].children[0].children[5].data.Value);
              break
            case 5:
              setSensorName([propertiesTable.data[0].children[1].children[0].children[0].data.Value]);
              setLocalization(propertiesTable.data[0].children[1].children[0].children[1].data.Value);
              setName(propertiesTable.data[0].children[1].children[0].children[2].data.Value);
              setField(propertiesTable.data[0].children[1].children[0].children[3].data.Value);
              setTemp(propertiesTable.data[0].children[1].children[0].children[4].data.Value);
              break
            case 4:
              setSensorName([propertiesTable.data[0].children[1].children[0].children[0].data.Value]);
              setLocalization(propertiesTable.data[0].children[1].children[0].children[1].data.Value);
              setName(propertiesTable.data[0].children[1].children[0].children[2].data.Value);
              setField(propertiesTable.data[0].children[1].children[0].children[3].data.Value);
              break 
           }
          }
        }, 1); 
      });
      highlighter.events.select.onClear.add(() => 
        updatePropertiesTable({ fragmentIdMap: {} }),
      );
    };

    //clipper
      const casters = components.get(OBC.Raycasters);
      casters.get(world);
      const clipper = components.get(OBC.Clipper);
      clipper.enabled = true;
      const edges = components.get(OBF.ClipEdges);
      clipper.Type = OBF.EdgesPlane;
      container.ondblclick = () => {
        if (clipper.enabled) {
          clipper.create(world);
        }
      };
      window.onkeydown = (event) => {
        if (event.code === "Delete" || event.code === "Backspace") {
          if (clipper.enabled) {
            clipper.delete(world);
          }
        }
      };


    const panel = BUI.Component.create(() => {
      const onTextInput = (e) => {
        const input = e.target;
        propertiesTable.queryString = input.value !== "" ? input.value : null;
      };
      const expandTable = (e) => {
        const button = e.target;
        propertiesTable.expanded = !propertiesTable.expanded;
        button.label = propertiesTable.expanded ? "Collapse" : "Expand";
      };

      return BUI.html`
        <bim-panel label="Menu" class="options-menu" style="z-index:2; position:absolute; bottom: 1em; right: 1em;">

          <bim-panel-section collapsed icon="mdi:gear" label="Settings">
            <bim-color-input 
              label="Background Color" color="#202932" 
              @input="${({ target }) => {
                if (world.scene) {
                  world.scene.three.background = new THREE.Color(target.color);
                }
              }}">
            </bim-color-input>
            <bim-number-input 
              slider step="0.1" label="Directional lights intensity" value="1.5" min="0.1" max="10"
              @change="${({ target }) => {
                if (world.scene) {
                  for (const child of world.scene.three.children) {
                    if (child instanceof THREE.DirectionalLight) {
                      child.intensity = target.value;
                    }
                  }
                }
              }}">
            </bim-number-input>
            <bim-number-input 
              slider step="0.1" label="Ambient light intensity" value="1" min="0.1" max="5"
              @change="${({ target }) => {
                if (world.scene) {
                  for (const child of world.scene.three.children) {
                    if (child instanceof THREE.AmbientLight) {
                      child.intensity = target.value;
                    }
                  }
                }
              }}">
            </bim-number-input>
          </bim-panel-section>
          
          <bim-panel-section collapsed icon="zondicons:edit-cut" label="Clipper">
            <bim-panel-section collapsed label="Controls">
              <bim-label>Double click: Create clipping plane</bim-label>
              <bim-label>Delete key: Delete or Backspace clipping plane</bim-label>
            </bim-panel-section>
            <bim-checkbox label="Clipper enabled" checked @change="${(event) => {
              clipper.enabled = event.target.checked;
              edges.visible = event.target.checked;
              }}">
            </bim-checkbox>
        
            <bim-checkbox label="Clipper visible" checked @change="${(event) => {
              clipper.visible = event.target.checked;
              }}">
            </bim-checkbox>
      
            <bim-color-input label="Planes Color" color="#202932" @input="${(event) => {
              clipper.material.color.set(event.target.color);
              }}">
            </bim-color-input>
            
            <bim-number-input slider step="0.01" label="Planes opacity" value="0.2" min="0.1" max="1"
              @change="${(event) => {
                clipper.material.opacity = parseFloat(event.target.value);
              }}">
            </bim-number-input>
            
            <bim-number-input slider step="0.1" label="Planes size" value="5" min="2" max="10"
              @change="${(event) => {
                clipper.size = parseFloat(event.target.value);
              }}">
            </bim-number-input>
            
            <bim-button label="Delete all" @click="${() => {
              clipper.deleteAll();
            }}">
            </bim-button>
          </bim-panel-section>

          <bim-panel-section collapsed icon="mage:box-3d-fill" label="IFC">
            ${loadIfcBtn}
            ${modelsList}
            <bim-panel-section collapsed icon="hugeicons:property-view" label="Properties">
            <div style="display: flex; gap: 0.5rem;">
              <bim-button @click=${expandTable} label=${propertiesTable.expanded ? "Collapse" : "Expand"}></bim-button>  
            </div> 
            <bim-text-input @input=${onTextInput} placeholder="Search Property" debounce="250"></bim-text-input>
              ${propertiesTable}
          </bim-panel-section>
          </bim-panel-section>



          <bim-panel-section collapsed icon="fluent-mdl2:line-chart" label="Dashboards">
            <bim-checkbox label="Dashboard enabled" unchecked
              @change="${({ target }) => {
                if(target.checked){
                  setShowDashboard(true);
                  setTimeout(() => {
                    graf0();
                  },1);
                }else{
                  setShowDashboard(false);
                }
              }}">
            </bim-checkbox>
          </bim-panel-section>

      </bim-panel-section>
        </bim-panel>
      `;
    });
    document.body.appendChild(panel);

    // Limpar recursos ao desmontar o componente
    return () => {
      components.dispose();
      document.body.removeChild(panel);
    };
  }, []);

  const handleOptionChangeTR = (event) => {
    const valueTR = event.target.value;
    setOptionChangeTR(valueTR);

    let startDate = new Date();
    let endDate = new Date();
    const refreshRateSelect = document.querySelector('.RefreshRate');

    if (valueTR !== 'Custom') {
      switch (valueTR) {
        case 'last1hour':
          startDate.setHours(startDate.getHours() - 1);
          break;
        case 'last1day':
          startDate.setDate(startDate.getDate() - 1);
          break;
        case 'last1week':
          startDate.setDate(startDate.getDate() - 7);
          break;
        case 'last1month':
          startDate.setMonth(startDate.getMonth() - 1);
          break;
        case 'last1year':
          startDate.setFullYear(startDate.getFullYear() - 1);
          break;
        default:
          break;
      }
      setStartTime(startDate);
      setEndTime(endDate);
      refreshRateSelect.disabled = false;
    } else {
      setStartTime('');
      setEndTime('');
      refreshRateSelect.disabled = true;
    }
  };

  const handleOptionChangeRR = (event) => {
    const valuerr = event.target.value;
    setOptionChangeRR(valuerr);
    let refreshTimeValue = 0; 
    switch (valuerr) {
      case '1min':
        refreshTimeValue = 60000;
        break;
      case '5min':
        refreshTimeValue = 300000;
        break;
      case '10min':
        refreshTimeValue = 600000;
        break;
      default:
        break;
    }
    setRefreshTime(refreshTimeValue);
  };

  const handleButtonClick = () => {
    if (!optionChangeTR) {
      document.getElementById("warning").style.display = "block";
    } else {
      document.getElementById("graf0").style.display = "none";
      document.getElementById("warning").style.display = "none";
      setCont(cont + 1);
      setShowGraf(true);
      console.log(cont);
 
      if (refreshTime > 0) {
        setTimeout(() => {
          const currentEndTime = endTime;
          currentEndTime.setTime(currentEndTime.getTime()+ refreshTime);
          setEndTime(currentEndTime);
          const submitButton = document.querySelector('.btn');
          if (submitButton) {
            submitButton.click();
          }
        }, refreshTime);
    }
    }
    };
  const graf0 = ()=>{
    var dados = [
      {
          x: [],
          y: [],
          mode: 'lines',
          type: 'scatter',
      }
    ];
    var layout = {
        title: '',
        xaxis: { title: '',showticklabels: false},
        yaxis: { title: '',showticklabels: false },
        paper_bgcolor:'transparent',
        plot_bgcolor:'rgba(0,0,0,0.7)',
      };
    var config = {
        displayModeBar: false
    };
    Plotly.newPlot('graf0', dados, layout, config);
  };

  return (
    <div id="container" style={{ width: '100vw', height: '100vh' ,position: 'relative'}}>
      {showGraf && (
        <Graf
        TempoInicio={startTime}
        TempoFim={endTime}
        Localizacao={localization}
        SensorName={sensorName}
        Name={name}
        Field={field}
        Max={''}
        Min={''}
        Temperatura={temp}
        NumberPar={numberOfProperties}
        importRef={cont}
      />
      )}
      {showDashboard && (
        <div id="dashboard" style={{ width: '50vw', height: '70vh' ,position: 'absolute', top:'0', left:'0', overflow: 'auto',resize: 'vertical', background:'rgba(0,0,0,0.5)'}}>
          <select className="TimeRange" onChange={handleOptionChangeTR} value={optionChangeTR} >
            <option value=""disabled hidden>Time Range</option>
            <option value="last1hour">Last Hour</option>
            <option value="last1day">Last Day</option>
            <option value="last1week">Last Week</option>
            <option value="last1month">Last Month</option>
            <option value="last1year">Last Year</option>
          </select>
          <select className="RefreshRate" onChange={handleOptionChangeRR} value={optionChangeRR}>
            <option value=""disabled hidden>Refresh Rate</option>
            <option value="none">None</option>
            <option value="1min">1 Minute</option>
            <option value="5min">5 Minutes</option>
            <option value="10min">10 Minutes</option>
          </select>
          <button className="btn" onClick={handleButtonClick}>Submit</button>
          <div className="Erro" id="warning" style={{ display: 'none' }} >Please select a Time Range before submitting*</div>
          <div className="loading" id="loading" style={{ display: 'none' }}>Loading...</div>
          <div id="graf0"></div>
          <div id="graf1"></div>
          <div id="graf2"></div>
          <div id="graf3"></div>
          <div id="graf4"></div>
          <div className="Erro" id="ErroData" style={{ display: 'none' }}>
            ERROR:Check if there is data for the time range defined*<br/>
            ERROR:Checks that the sensor has been selected*<br/>
            ERROR:Checks the connection to the database*
            </div>
        </div>
      )}
   </div>
  );
};

export default WorldComponent;
