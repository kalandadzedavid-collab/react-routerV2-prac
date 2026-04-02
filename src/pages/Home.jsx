import { Link } from "react-router-dom";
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

const Home = () => {
  return (
    <div>
      <h2>home</h2>
      <ProductList />
    </div>
  );
};

export default Home;

function ProductList() {
  return (
    <>
      {data.map((item) => {
        return <Product id={item.id} key={item.id} title={item.title} body={item.body} />;
      })}
    </>
  );
}

function Product({ title, body, id }) {
  return (
    <>
      <div>
        <h2>{title}</h2>
        <h3>{body}</h3>
        <Link to={`/details/${id}`}>view details</Link>
      </div>
    </>
  );
}
