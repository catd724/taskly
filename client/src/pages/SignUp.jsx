import React from 'react'
import { useForm } from 'react-hook-form';
import { data, Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import {API_BASE_URL} from '../util.js';

import { useUser } from '../context/UserContext.jsx';


import {
  FormControl,
  Input,
  Button,
  Text,
  Box,
  Flex,
  Heading,
  Stack,
  FormErrorMessage
} from '@chakra-ui/react';


const SignUp = () => {
  const {updateUser} = useUser();
  const navigate = useNavigate();
 const {
  handleSubmit,
  register,
  formState: {errors, isSubmitting},
 }  = useForm();
 
 
 const doSubmit = async (formData) => {
  try{
    const res = await fetch(`${API_BASE_URL}/auth/signup`,{
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    // this response is coming from the express server that we set previously
    const data = await res.json();
    if(res.status === 200){
      toast.success('Sign Up Successful. You are now logged in.');
      updateUser(data);
      useNavigate('/profile')
    } else{
      toast.error(data.message);
    }
  }catch(error){
    toast.error('Something went wrong');
  }
  
  }
  return (
    <Box p='3' maxH='lg' mx='auto'>
      <Heading as='h1'
       textAlign='center'
       fontSize='3xl'
       fontWeight='semibold'
       my='7'></Heading>
    <form onSubmit={handleSubmit(doSubmit)}>
      <Stack gap='4'>
        <FormControl isInvalid={errors.username}>
          <Input
            type='text'
            placeholder='Username'
            id='username'
            {...register('username',{required: 'Username is required'})}
          />
          <FormErrorMessage>{errors.username && errors.username.message}</FormErrorMessage>
        </FormControl>

        <FormControl isInvalid={errors.email}>
          <Input
            type='email'
            placeholder='Email'
            id='email'
            {...register('email',{required: 'Email is required'})}
          />
          <FormErrorMessage>{errors.email && errors.email.message}</FormErrorMessage>
        </FormControl>

        <FormControl isInvalid={errors.password}>
          <Input
            type='password'
            placeholder='Password'
            id='password'
            {...register('password',{required: 'Password is required'})}
          />
          <FormErrorMessage>{errors.password && errors.password.message}</FormErrorMessage>
        </FormControl>
        <Button
          colorScheme='teal'
          textTransform='uppercase'
          type='submit'
          isLoading={isSubmitting}
        >
          Sign Up
        </Button>
        </Stack>
    </form>
     <Flex gap='2' mt='5'>
      <Text>Already have an account?</Text>
      <Link to={'/signin'}>      <Text as='span' color='blue.400'>
        Sign In
      </Text>
  </Link>
    </Flex> 
    </Box>
      );
};

export default SignUp