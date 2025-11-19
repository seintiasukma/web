import { useState } from 'react';
import '../App.css'
import Menu from '../componen/Menu';
import dataMenu from "../data/menu";
import Select from 'react-select';

function Home() {
    // eslint-disable-next-line no-unused-vars
    const [product, setProducts] = useState(dataMenu);
    const [selectedCategory, setSelectedCategory] = useState(null);

    const categories = Array.from(
        new Set(product.map((res) => res.category))
    )

    const categoryOptions = categories.map((category) => ({
        value : category,
        label : category
    }))

    const filterProducts = selectedCategory ? product.filter((product) => product.category === selectedCategory.value): product;
    return (
        <>
            <h2 className="menu-title"></h2>
            <p> Welcome to <strong>Resto Mama Mia!</strong>
            </p>
                <div className='flex items-center mt-5 gap-2 justify-end'>
                    <div>Filter :</div>
                    <div>
                        <Select
                        options={categoryOptions}
                        isClearable
                        placeholder='Select category'
                        onChange={(selectOption) => setSelectedCategory(selectOption)}
                        value={selectedCategory}
                        />
                    </div>
                </div>
            <Menu menuData={filterProducts}/>
        </>
    );
}

export default Home