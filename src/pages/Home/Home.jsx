import { useEffect, useState } from 'react';
import axios from 'axios';
import ProductCard from '../../ProductCard';
import { useSearchParams } from 'react-router-dom';
import ProductCarousel from '../../ProductCarousel/ProductCarousel';

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();
  const searchTerm = searchParams.get('search')?.toLowerCase() || '';

  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await axios.get('https://dummyjson.com/products?limit=100');
        setProducts(response.data.products);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching products:", error);
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  if(loading) return <p>Loading products...</p>;

  // Filter products by title or description based on searchTerm
  const filteredProducts = products.filter(product =>
    product.title.toLowerCase().includes(searchTerm) ||
    product.description.toLowerCase().includes(searchTerm)
  );

  return (
    <>
     <ProductCarousel />
      {searchTerm && (
        <p>
          Showing results for "<strong>{searchTerm}</strong>" ({filteredProducts.length} items)
        </p>
      )}
      
      <div className="row">
        {filteredProducts.length > 0 ? (
          filteredProducts.map(product => (
            <div key={product.id} className="col-md-3 mb-4">
              <ProductCard product={product} />
            </div>
          ))
        ) : (
          <p>No products found matching your search.</p>
        )}
      </div>
    </>
  );
}

export default Home;
