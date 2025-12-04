/* eslint-disable react/prop-types */
import ProductForm from '../NewProductTypeAdd/ProductForm';

const EditProduct = ({data, handleModalOpen}) => {
  return (
    <ProductForm
      data={data}
      operation={'Edit'}
      handleModalOpen={handleModalOpen}
    />
  );
};

export default EditProduct;
