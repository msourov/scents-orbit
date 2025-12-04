import React, {useEffect, useState} from 'react';
import {Typography, Grid, Box, Button, Paper} from '@mui/material';
import AppCard from '@crema/core/AppCard';
import EmailVerificationStatus from './EmailVerificationStatus/EmailVerificationStatus';
import KYCStatus from './KYCStatus/KYCStatus';
import sendRequest from 'pages/common/common';
import KYCPendingTable from './KYCPendingTable';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from 'recharts';
import {useAuthMethod} from '@crema/utility/AuthHooks';

const salesData = [
  {name: 'Jan', sales: 4000},
  {name: 'Feb', sales: 3000},
  {name: 'Mar', sales: 5000},
  {name: 'Apr', sales: 4000},
  {name: 'May', sales: 6000},
  {name: 'Jun', sales: 7000},
];

const customerEngagement = [
  {name: 'Page A', visits: 400},
  {name: 'Page B', visits: 800},
  {name: 'Page C', visits: 700},
  {name: 'Page D', visits: 900},
  {name: 'Page E', visits: 1000},
];

const sellerDistribution = [
  {name: 'Electronics', value: 45},
  {name: 'Clothing', value: 25},
  {name: 'Home Appliances', value: 15},
  {name: 'Books', value: 15},
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

const Dashboard = () => {
  const [userData, setUserData] = useState('');
  const [pendingReviewData, setPendingReviewData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEmailVerified, setIsEmailVerified] = useState(false);
  const {logout} = useAuthMethod();

  useEffect(() => {
    const storedUserData = JSON.parse(localStorage.getItem('user'));
    if (storedUserData) {
      setUserData(storedUserData);
    }
    if (storedUserData?.is_superuser) {
      fetchPendingReviewData();
    }
  }, []);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user) {
      user.is_email_verified = isEmailVerified;
      localStorage.setItem('user', JSON.stringify(user));
    }
  }, [isEmailVerified]);

  const fetchPendingReviewData = async () => {
    try {
      const response = await sendRequest(
        'get',
        `${process.env.REACT_APP_BASE_URL}/user-api/pending-review/`,
      );

      if (response?.status === 200) {
        // console.log(
        //   'Pending review data fetched successfully:',
        //   response?.pending_data,
        // );
        setPendingReviewData(response?.pending_data);
      } else {
        throw new Error(response.data.message);
      }
    } catch (error) {
      console.error('Error fetching pending review data:', error.response);
      if (error?.response?.status === 401) {
        logout();
      }
    } finally {
      setLoading(false);
    }
  };

  const checkEmailVerified = (value) => {
    setIsEmailVerified(value);
  };
  // console.log(isEmailVerified);
  return (
    <AppCard>
      <Typography variant='h2' className='text-gray-500'>
        Dashboard
      </Typography>
      {userData?.role !== 'admin' ? (
        <>
          <Box mt={4} mb={2}>
            <Grid container spacing={2} justifyContent='space-between'>
              <Grid item xs={12} md={6}>
                <EmailVerificationStatus
                  checkEmailVerified={checkEmailVerified}
                />
              </Grid>
            </Grid>
          </Box>

          <Box mt={4}>
            <Grid item xs={12} md={6}>
              {isEmailVerified ? (
                <KYCStatus userData={userData} />
              ) : (
                <Button variant='contained'>
                  Verify your email first to submit KYC
                </Button>
              )}
            </Grid>
          </Box>
          <Box my={20}>
            <Grid container spacing={3} justifyContent='center'>
              {/* Sales Data - Seller's perspective */}
              {userData?.is_supplier && (
                <Box className='w-full flex flex-wrap justify-around gap-6 md:gap-0'>
                  <Grid
                    item
                    xs={12}
                    md={6}
                    lg={6}
                    className='max-w-[80%] md:max-w-[40%]'
                  >
                    <Paper
                      sx={{p: 2, display: 'flex', flexDirection: 'column'}}
                    >
                      <Typography variant='h6' gutterBottom>
                        Monthly Sales (Seller)
                      </Typography>
                      <ResponsiveContainer width='100%' height={300}>
                        <LineChart
                          data={salesData}
                          margin={{top: 5, right: 30, left: 20, bottom: 5}}
                        >
                          <CartesianGrid strokeDasharray='3 3' />
                          <XAxis dataKey='name' />
                          <YAxis />
                          <Tooltip />
                          <Line
                            type='monotone'
                            dataKey='sales'
                            stroke='#8884d8'
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </Paper>
                  </Grid>
                  <Grid
                    item
                    xs={12}
                    md={6}
                    lg={6}
                    className='max-w-[80%] md:max-w-[40%]'
                  >
                    <Paper
                      sx={{p: 2, display: 'flex', flexDirection: 'column'}}
                    >
                      <Typography variant='h6' gutterBottom>
                        Seller Product Distribution
                      </Typography>
                      <ResponsiveContainer width='100%' height={300}>
                        <PieChart>
                          <Pie
                            data={sellerDistribution}
                            dataKey='value'
                            cx='50%'
                            cy='50%'
                            outerRadius={80}
                            fill='#8884d8'
                            label
                          >
                            {sellerDistribution.map((entry, index) => (
                              <Cell
                                key={`cell-${index}`}
                                fill={COLORS[index % COLORS.length]}
                              />
                            ))}
                          </Pie>
                        </PieChart>
                      </ResponsiveContainer>
                    </Paper>
                  </Grid>
                </Box>
              )}

              {/* Customer Engagement - Customer's perspective */}
              {userData?.is_customer && (
                <Box className='w-full flex flex-wrap justify-around gap-6 md:gap-0'>
                  <Grid
                    item
                    xs={12}
                    md={6}
                    lg={6}
                    className='max-w-[80%] md:max-w-[40%]'
                  >
                    <Paper
                      sx={{p: 2, display: 'flex', flexDirection: 'column'}}
                    >
                      <Typography variant='h6' gutterBottom>
                        Customer Engagement
                      </Typography>
                      <ResponsiveContainer width='100%' height={300}>
                        <BarChart data={customerEngagement}>
                          <CartesianGrid strokeDasharray='3 3' />
                          <XAxis dataKey='name' />
                          <YAxis />
                          <Tooltip />
                          <Bar dataKey='visits' fill='#8884d8' />
                        </BarChart>
                      </ResponsiveContainer>
                    </Paper>
                  </Grid>
                  <Grid
                    item
                    xs={12}
                    md={6}
                    lg={6}
                    className='max-w-[80%] md:max-w-[40%]'
                  >
                    <Paper
                      sx={{p: 2, display: 'flex', flexDirection: 'column'}}
                    >
                      <Typography variant='h6' gutterBottom>
                        Customer Purchases
                      </Typography>
                      <ResponsiveContainer width='100%' height={300}>
                        <LineChart data={salesData}>
                          <XAxis dataKey='name' />
                          <YAxis />
                          <Tooltip />
                          <Line
                            type='monotone'
                            dataKey='sales'
                            stroke='#82ca9d'
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </Paper>
                  </Grid>
                </Box>
              )}
            </Grid>
          </Box>
        </>
      ) : (
        <Box mt={4}>
          <KYCPendingTable
            pendingReviewData={pendingReviewData}
            loading={loading}
          />
        </Box>
      )}
    </AppCard>
  );
};

export default Dashboard;
