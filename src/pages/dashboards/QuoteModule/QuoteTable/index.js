/* eslint-disable react/prop-types */
import Table from '@mui/material/Table';
import TableHead from '@mui/material/TableHead';
import TableBody from '@mui/material/TableBody';
import TableHeading from './TableHeading';
import TableItem from './TableItem';
import AppTableContainer from '@crema/core/AppTableContainer';
import {TableCell, TableRow} from '@mui/material';

const QuoteTable = ({quoteList, isCustomer, isAdmin}) => {
  return (
    <AppTableContainer>
      <Table className='table'>
        <TableHead>
          <TableHeading isAdmin={isAdmin} isCustomer={isCustomer} />
        </TableHead>
        <TableBody>
          {quoteList.length === 0 ? (
            <TableRow>
              <TableCell colSpan={10} align='center'>
                No data
              </TableCell>
            </TableRow>
          ) : (
            quoteList.map((data, index) => (
              <TableItem
                key={index}
                data={data}
                index={index}
                isCustomer={isCustomer}
              />
            ))
          )}
        </TableBody>
      </Table>
    </AppTableContainer>
  );
};

export default QuoteTable;
