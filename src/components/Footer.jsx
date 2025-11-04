import { Box, Text } from "@chakra-ui/react";

const Footer = () => {
  return (
    <Box textAlign="center" py={4} bg="green.700" color="white" mt={8}>
      <Text fontSize="sm">
        © {new Date().getFullYear()} EcoAgent | Built with 💚 by Team EcoInnovators
      </Text>
    </Box>
  );
};

export default Footer;
