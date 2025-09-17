import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';

function ProductCard({ product }) {
  return (
    <Card className="h-100">
      <Card.Img 
        variant="top" 
        src={product.thumbnail} 
        alt={product.title} 
        style={{ objectFit: 'cover', height: '200px' }} 
      />
      <Card.Body className="d-flex flex-column">
        <Card.Title>{product.title}</Card.Title>
        <Card.Text className="flex-grow-1">${product.price.toFixed(2)}</Card.Text>
        <Link to={`/product/${product.id}`} className="btn btn-primary mt-auto">
          View Details
        </Link>
      </Card.Body>
    </Card>
  );
}

export default ProductCard;
