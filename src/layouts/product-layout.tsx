import { Outlet } from "react-router";

const ProductLayout = () => {
    return (
        <div className={'w-screen min-h-screen'}>
            <header className={'flex justify-center items-center p-10'}>
                <h1 className={'text-gray-600 text-6xl'}>Products</h1>
            </header>
            <div className={'w-full h-4 bg-black'} />
            <div className={'h-20'} />
            <div className={'w-full h-0.5 bg-gray-600'} />
            <main>
                <Outlet />
            </main>
        </div>
    );
};

export default ProductLayout;