import { Pie } from "react-chartjs-2"
import { Chart as chartJs, ArcElement, Tooltip, Legend} from  "chart.js"


chartJs.register (ArcElement, Tooltip, Legend);

interface props{
    data:{activity:string, hours:number}[]
}

const TimeChart = ({data}:props) => {

    const chartData = {
        labels: data.map((d) => d.activity),
        datasets: [
            {
                label:"Hours",
                data:data.map((d) => d.hours),
                backgroundColor: [
                    "#FF6384", "#36A2EB", "#FFCE56", "#4BC0C0", "#9966FF",
                ],
                borderwidth: 1,
            }
        ]
    }
  return <Pie data={chartData}/>
}

export default TimeChart
