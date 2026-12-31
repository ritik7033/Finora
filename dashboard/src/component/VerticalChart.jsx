import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js'
import { Bar } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
)

export const options = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false,
    },
    title: {
      display: true,
      text: 'Current Value by Stock',
    },
  },
  scales: {
    x: {
      ticks: {
        maxRotation: 0,
        callback(value) {
          const name = this.getLabelForValue(value)

          if (this.chart.width >= 480) return name

          const shortNames = {
            'Caplin Point Laboratories': 'Caplin Point',
            'Patanjali Foods': 'Patanjali',
            'Hindustan Copper': 'Hind. Copper',
          }

          return shortNames[name] ?? (
            name.length > 12 ? `${name.slice(0, 11)}…` : name
          )
        },
      },
    },
  },
}

export function Verticalchart({ data }) {
  return (
    <Bar
      options={options}
      data={data}
    />
  )
}