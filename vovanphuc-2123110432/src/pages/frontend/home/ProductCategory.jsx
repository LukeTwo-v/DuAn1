import { useEffect, useState } from "react";
import ProductServices from "../services/ProductServices";
import ProductCard from "../../../components/ProductCard";

const ProductCategory = ({ category }) => {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        (async () => {
            const result = await ProductServices.getCategory(4, category.id);
            setProducts(result);
        })();
    }, [category.id]);

    if (products && products.length > 0) {
        return (
            <div className='container mx-auto px-4'>
                <h1 className='text-3xl py-4'>{category.name}</h1>
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6'>
                    {products.map((product, index) => {
                        return (
                            <ProductCard
                                key={index}
                                product={product}
                                type='new'
                            />
                        );
                    })}
                </div>
            </div>
        );
    }

    return null;
};

export default ProductCategory;
