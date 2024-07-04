import React, { useState, useEffect } from 'react';
import { InfluxDB } from "https://cdn.skypack.dev/@influxdata/influxdb-client";
import Plotly from 'plotly.js-dist/plotly';

const influxConfig = {
  url: process.env.REACT_APP_API_URL,
  token: process.env.REACT_APP_API_TOKEN,
};
const org = process.env.REACT_APP_ORG;


export const Graf = (props) => {
  let PeriodoAgregacao
  const diffEmDias = (new Date(props.TempoFim) - new Date(props.TempoInicio)) / (1000 * 60 * 60);
  if (diffEmDias <= 2) {
    PeriodoAgregacao = "2m"
  }else if (diffEmDias <= 24) {  // 720 horas é igual a 30 dias
    PeriodoAgregacao = "1h";
  } else if (diffEmDias <= (7*24)) {  // 2160 horas é igual a 90 dias
    PeriodoAgregacao = "12h";
  } else {
    PeriodoAgregacao = "24h";
  }

  let fluxQuery;
  switch(props.NumberPar){
    case 4:
      fluxQuery = `
        from(bucket: "${props.Localizacao}")
        |> range(start: ${props.TempoInicio.toISOString()}, stop: ${props.TempoFim.toISOString()})
        |> filter(fn: (r) => r["Sensor_name"] == "${props.SensorName[0]}")
        |> aggregateWindow(every: ${PeriodoAgregacao}, fn:mean, createEmpty: false)
        |> yield(name: "mean")
      `;
      break;
    case 5: 
      fluxQuery = `
        from(bucket: "${props.Localizacao}")
        |> range(start: ${props.TempoInicio.toISOString()}, stop: ${props.TempoFim.toISOString()})
        |> filter(fn: (r) => r["Sensor_name"] == "${props.SensorName[0]}" or r["Sensor_name"] == "${props.Temperatura}")
        |> aggregateWindow(every: ${PeriodoAgregacao}, fn:mean , createEmpty: false)
        |> yield(name: "mean")
      `;
      break;
      case 6: 
      fluxQuery = `
        from(bucket: "${props.Localizacao}")
        |> range(start: ${props.TempoInicio.toISOString()}, stop: ${props.TempoFim.toISOString()})
        |> filter(fn: (r) => r["Sensor_name"] == "${props.SensorName[0]}" or r["Sensor_name"] == "${props.SensorName[1]}" or r["Sensor_name"] == "${props.Temperatura}")
        |> aggregateWindow(every: ${PeriodoAgregacao}, fn:mean , createEmpty: false)
        |> yield(name: "mean")
      `;
      break;
    case 7: 
      fluxQuery = `
        from(bucket: "${props.Localizacao}")
        |> range(start: ${props.TempoInicio.toISOString()}, stop: ${props.TempoFim.toISOString()})
        |> filter(fn: (r) => r["Sensor_name"] == "${props.SensorName[0]}" or r["Sensor_name"] == "${props.SensorName[1]}" or r["Sensor_name"] == "${props.SensorName[2]}")
        |> aggregateWindow(every: ${PeriodoAgregacao}, fn:min , createEmpty: false)
        |> yield(name: "min")
        from(bucket: "${props.Localizacao}")
        |> range(start: ${props.TempoInicio.toISOString()}, stop: ${props.TempoFim.toISOString()})
        |> filter(fn: (r) => r["Sensor_name"] == "${props.SensorName[0]}" or r["Sensor_name"] == "${props.SensorName[1]}" or r["Sensor_name"] == "${props.SensorName[2]}" or r["Sensor_name"] == "${props.Temperatura}")
        |> aggregateWindow(every: ${PeriodoAgregacao}, fn:mean , createEmpty: false)
        |> yield(name: "mean")
        from(bucket: "${props.Localizacao}")
        |> range(start: ${props.TempoInicio.toISOString()}, stop: ${props.TempoFim.toISOString()})
        |> filter(fn: (r) => r["Sensor_name"] == "${props.SensorName[0]}" or r["Sensor_name"] == "${props.SensorName[1]}" or r["Sensor_name"] == "${props.SensorName[2]}")
        |> aggregateWindow(every: ${PeriodoAgregacao}, fn: max , createEmpty: false)
        |> yield(name: "max")
      `;      
  }
  function storeDataInObjects(data) {
    const sensorData = {}; // Objeto para armazenar os dados separados por série
    data.forEach((row) => {
      const { _value, _time, Sensor_name ,result} = row;
      if (!sensorData[Sensor_name]) {
        sensorData[Sensor_name] = [];
      }
      if (!sensorData[Sensor_name][result]) {
        sensorData[Sensor_name][result] = [];
      }
      sensorData[Sensor_name][result].push({_value,_time});
    });
    // Retorna o objeto com os dados separados por série e os tempos
    return sensorData;
  }
  const layoutdefault= {
    title: `Erro: No data`,
    xaxis: {
      title: 'Time',
    },
    yaxis: {
      title: 'Values',
      range: [props.Min, props.Max]
    },
    paper_bgcolor:'transparent',
    plot_bgcolor:'rgba(0,0,0,0.7)',
    font:{
      color: 'rgba(255,255,255,1)'
    },
  };

  const layout = {
    title: `${props.Name} ${props.Field}`,
    xaxis: {
      title: 'Time',
    },
    yaxis: {
      title: 'Values',
      range: [props.Min, props.Max]
    },
    paper_bgcolor:'transparent',
    plot_bgcolor:'rgba(0,0,0,0.7)',
    font:{
      color: 'rgba(255,255,255,1)'
    },
  };
  const layoutt = {
    title: `${props.Temperatura} termómetro`,
    xaxis: {
      title: 'Time',
    },
    yaxis: {
      title: 'Values',
      range: [props.Min, props.Max]
    },
    paper_bgcolor:'transparent',
    plot_bgcolor:'rgba(0,0,0,0.7)',
    font:{
      color: 'rgba(255,255,255,1)'
    },
  };
  function plotGraph(sensorData, sensorNames, result, grafn, layout) {
    const data = sensorNames.map(sensorName => {
      const xValues = sensorData[sensorName][result].map(data => data._time);
      const yValues = sensorData[sensorName][result].map(data => data._value);
  
      // Encontrar os índices dos pontos com os valores máximos e mínimos de Y
      const maxIndex = yValues.indexOf(Math.max(...yValues));
      const minIndex = yValues.indexOf(Math.min(...yValues));
  
      return {
        x: xValues,
        y: yValues,
        type: 'scatter',
        mode: 'lines+markers',
        name: `${sensorName} ${result}`,
        marker: {
          size: yValues.map((y, i) => (i === maxIndex || i === minIndex) ? 10 : 0),   
          symbol: yValues.map((y, i) => {
            if (i === maxIndex) return 'triangle-up';  
            if (i === minIndex) return 'triangle-down';
            return '';  
          })
        }
      };
    });
  
    Plotly.newPlot(grafn, data, layout);
  }

  useEffect(() => {
    async function queryAndSetData() {
      try {
        const queryApi = new InfluxDB(influxConfig).getQueryApi(org);
        const data = [];
        const loading = document.getElementById("loading")
        loading.style.display = "block";
        document.getElementById("ErroData").style.display = "none";
        document.getElementById("graf1").style.display = "none";
        document.getElementById("graf2").style.display = "none";
        document.getElementById("graf3").style.display = "none";
        document.getElementById("graf4").style.display = "none";
        await queryApi.queryRows(fluxQuery, {
          next(row, tableMeta) {
            const rowData = tableMeta.toObject(row);
            data.push(rowData);
          },
          complete() {
            const sensorData  = storeDataInObjects(data);
            const graf2 = document.getElementById("graf2")
            const graf3 = document.getElementById("graf3")
            const graf4 = document.getElementById("graf4")
            if(props.NumberPar===7){
              graf2.style.display = "block";
              graf3.style.display = "block";
              graf4.style.display = "block";
              loading.style.display = "none";
              plotGraph(sensorData,props.SensorName, "mean","graf1",layout);
              plotGraph(sensorData,props.SensorName, "min","graf2",layout);
              plotGraph(sensorData,props.SensorName, "max","graf3",layout);
              plotGraph(sensorData,[props.Temperatura], "mean","graf4",layoutt);
              document.getElementById("graf1").style.display = "block";
            } else if(props.NumberPar===6){
              graf2.style.display = "none";
              graf3.style.display = "none";
              graf4.style.display = "block";
              loading.style.display = "none";
              plotGraph(sensorData,props.SensorName, "mean","graf1",layout);
              plotGraph(sensorData,[props.Temperatura], "mean","graf4",layoutt);
              document.getElementById("graf1").style.display = "block";
            } else if(props.NumberPar===5){
              graf2.style.display = "none";
              graf3.style.display = "none";
              graf4.style.display = "block";
              loading.style.display = "none";
              plotGraph(sensorData,props.SensorName, "mean","graf1",layout);
              plotGraph(sensorData,[props.Temperatura], "mean","graf4",layoutt);
              document.getElementById("graf1").style.display = "block";
            } else {
              graf2.style.display = "none";
              graf3.style.display = "none";
              graf4.style.display = "none";
              loading.style.display = "none";
              plotGraph(sensorData,props.SensorName, "mean","graf1",layout);
              document.getElementById("graf1").style.display = "block";
            }
          },
          error(error) {
            console.log("QUERY FAILED", error);
            loading.style.display = "none";
            const now = new Date();
            const formattedTime = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}T${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:00Z`;
            const ErroData = {"Erro":{"mean":[{"_time":formattedTime,"_value":0}]}};
            plotGraph(ErroData, ["Erro"],"mean","graf1",layoutdefault);
            document.getElementById("graf1").style.display = "block";
            document.getElementById("ErroData").style.display = "block";
          },
        });

        // Renderizar o gráfico após os dados serem atualizados
      } catch (error) {
        console.error("Error:", error);
        document.getElementById("loading").style.display = "none";
        var dadose = [
          {
              x: [],
              y: [],
              mode: 'lines',
              type: 'scatter',
          }
        ];
        var layoute= {
            title: 'Error: No data',
            xaxis: { title: 'Times',showticklabels: false},
            yaxis: { title: 'Values',showticklabels: false },
            paper_bgcolor:'transparent',
            plot_bgcolor:'rgba(0,0,0,0.7)',
            font:{color: 'rgba(255,255,255,1)'},
          };
        var confige = {
            displayModeBar: false
        };
        Plotly.newPlot('graf0', dadose, layoute, confige);
        document.getElementById("graf0").style.display = "block";
        document.getElementById("ErroData").style.display = "block";
      }
    }

    queryAndSetData();
  }, [props.importRef]);

};
export default Graf;
