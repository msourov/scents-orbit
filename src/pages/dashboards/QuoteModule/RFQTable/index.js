/* eslint-disable react/prop-types */
import {useEffect, useState} from 'react';
import Table from '@mui/material/Table';
import TableHead from '@mui/material/TableHead';
import TableBody from '@mui/material/TableBody';
import TableHeading from './TableHeading';
import TableItem from './TableItem';
import AppTableContainer from '@crema/core/AppTableContainer';
import jwtAxios from '@crema/services/auth/jwt-auth';
import {TableCell, TableRow} from '@mui/material';

const RFQTable = ({rfqList, isSupplier, isAdmin}) => {
  const [filter, setFilter] = useState('all');
  const [showNoData, setShowNoData] = useState(false);
  const [filteredData, setFilteredData] = useState([]);

  useEffect(() => {
    if (rfqList && filter === 'all') {
      setFilteredData(
        [...rfqList].sort(
          (a, b) => new Date(b.created_at) - new Date(a.created_at),
        ),
      );
      setShowNoData(rfqList.length === 0);
    } else {
      const getFilteredData = async () => {
        try {
          let response;
          if (filter !== 'all') {
            response = await jwtAxios.get(
              `/quote-api/rfq-filter?quote_status=${filter}`,
            );
            setFilteredData(
              (response.data?.data || []).sort(
                (a, b) => new Date(b.created_at) - new Date(a.created_at),
              ),
            );
            setShowNoData(response.data?.data.length === 0);
          }
        } catch (error) {
          console.error(error);
          setShowNoData(true);
        }
      };
      getFilteredData();
    }
  }, [filter, rfqList]);

  const handleFilterChange = async (value) => {
    setFilter(value);
  };

  return (
    <AppTableContainer>
      <Table className='table'>
        <TableHead>
          <TableHeading
            isAdmin={isAdmin}
            onFilterChange={handleFilterChange}
            isSupplier={isSupplier}
          />
        </TableHead>
        <TableBody>
          {filteredData.length === 0 && showNoData ? (
            <TableRow>
              <TableCell colSpan={10} align='center'>
                No data
              </TableCell>
            </TableRow>
          ) : (
            filteredData.map((data, index) => (
              <TableItem
                data={data}
                key={data.id}
                index={index}
                isAdmin={isAdmin}
                isSupplier={isSupplier}
              />
            ))
          )}
        </TableBody>
      </Table>
    </AppTableContainer>
  );
};

export default RFQTable;
