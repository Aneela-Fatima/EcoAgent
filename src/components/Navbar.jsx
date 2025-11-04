import { Link as RouterLink } from "react-router-dom";
import {
  Box,
  Flex,
  Link,
  Heading,
  Button,
  useColorModeValue,
} from "@chakra-ui/react";

const Navbar = () => {
  const bg = useColorModeValue("green.600", "green.900");
  const color = useColorModeValue("white", "green.100");

  return (
    <Box bg={bg} color={color} py={3} px={6} shadow="md">
      <Flex justify="space-between" align="center">
        <Heading size="md">🌍 EcoAgent</Heading>
        <Flex gap={6}>
          <Link as={RouterLink} to="/" _hover={{ textDecoration: "none", color: "green.200" }}>
            Home
          </Link>
          <Link as={RouterLink} to="/dashboard" _hover={{ textDecoration: "none", color: "green.200" }}>
            Dashboard
          </Link>
          <Link as={RouterLink} to="/alerts" _hover={{ textDecoration: "none", color: "green.200" }}>
            Alerts
          </Link>
          <Link as={RouterLink} to="/predictions" _hover={{ textDecoration: "none", color: "green.200" }}>
            Predictions
          </Link>
          <Link as={RouterLink} to="/tips" _hover={{ textDecoration: "none", color: "green.200" }}>
            Tips
          </Link>
          <Link as={RouterLink} to="/about" _hover={{ textDecoration: "none", color: "green.200" }}>
            About
          </Link>
        </Flex>
        <Button colorScheme="whiteAlpha" size="sm">
          Refresh Data
        </Button>
      </Flex>
    </Box>
  );
};

export default Navbar;
