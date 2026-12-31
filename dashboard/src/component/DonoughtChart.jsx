import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js'
import { Doughnut } from 'react-chartjs-2'

ChartJS.register(ArcElement, Tooltip, Legend)

const options = {
  responsive: true,
  maintainAspectRatio: true,
  cutout: '65%',
  plugins: {
    legend: {
      position: 'bottom',
      labels: {
        boxWidth: 10,
        boxHeight: 10,
        padding: 10,
        font: { size: 10 }
      }
    }
  }
}

export function DonoughtChart({ data }) {
  return (
    <div style={{ maxWidth: 320, margin: '0 auto', padding: '12px' }}>
      <Doughnut data={data} options={options} />
    </div>
  )
}