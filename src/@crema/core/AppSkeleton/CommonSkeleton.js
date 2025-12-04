/* eslint-disable react/prop-types */
import {
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from '@mui/material';

const CommonSkeleton = ({TableHeading, colLength, rowCount = 5}) => {
  return (
    <Table sx={{width: '100%'}}>
      <TableHead>
        <TableHeading />
      </TableHead>
      <TableBody>
        {Array.from({length: rowCount}).map((_, rowIndex) => (
          <TableRow key={rowIndex}>
            {Array.from({length: colLength}).map((_, colIndex) => (
              <TableCell
                key={colIndex}
                align='left'
                sx={{width: `${100 / colLength}%`}}
              >
                <Skeleton
                  variant={colIndex === 7 ? 'rectangular' : 'text'}
                  animation='wave'
                  height={20}
                  width='100%'
                />
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

CommonSkeleton.defaultProps = {
  TableHeading: () => null, // Render nothing by default if TableHeading is not provided
  colLength: 8, // Default to 8 columns
};

export default CommonSkeleton;
