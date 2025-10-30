import React, { useEffect, useState } from 'react'
import Chart from 'react-google-charts';

const LineChart = ({historicalData}) => {
    const [data, setData] = useState(["Date", "Prices"]);

    console.log('historicalData', historicalData);

    useEffect(()=>{
    let dataCopy = [['Date', "Price"]];
    if(historicalData?.prices){
        historicalData.prices.map((item)=>{
            dataCopy.push([`${new Date(item[0]).toLocaleDateString().slice(0,-5)}`, item[1]])
        })
        setData(dataCopy);
    }

    },[historicalData])

    console.log('lineChartData',data)
  return (
    <Chart chartType="LineChart" data={data} height="100%" legendToggle/>
    // <p>temp</p>
  )
}

export default LineChart
