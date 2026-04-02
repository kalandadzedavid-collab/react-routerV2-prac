import { useParams, Link } from "react-router-dom";

const data = [
  {
    id: 1,
    title: "product title 1",
    body: "product description",
  },
  {
    id: 2,
    title: "product title 2",
    body: "product description",
  },
  {
    id: 3,
    title: "product title 3",
    body: "product description",
  },
];

const CardDetails = () => {
  let { id } = useParams();

  let filteredData = data.filter((item) => {
    return item.id === +id;
  })[0];

  return (
    <div>
      <h2>Details page</h2>

      <h3>card id is : {id} </h3>
      <h4>{filteredData.title}</h4>
      <h5>{filteredData.body}</h5>
      <Link to="/">Back to main page</Link>
    </div>
  );
};

export default CardDetails;
