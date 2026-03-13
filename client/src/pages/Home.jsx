import React from 'react'
import {Box, Heading, Button} from '@chakra-ui/react';
const Home = ()=> {
  return (
    <Box p='4'>
      <Heading>Home</Heading>
      <Button color='blue.500' >Sign In</Button>
      <Button >Sign Up</Button>
    </Box>
  );
}

export default Home