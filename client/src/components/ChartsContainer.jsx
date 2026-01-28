import BarChartComponent from "./BarChartComponent"
const ChartsContainer = ({data}) => {

  return (
    <>
      <h4 className="text-white font-semibold  px-6 xs:px-8"> registered per month:</h4>

    <BarChartComponent data={data}/>

    </>
  )
}
export default ChartsContainer
