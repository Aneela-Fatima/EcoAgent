import { Box, Heading, Text } from "@chakra-ui/react";

const Predictions = () => {
  return (
    <Box textAlign="center" py={10}>
      <Heading>🔮 Climate Predictions</Heading>
      <Text color="gray.600">Groq AI will predict future weather and CO₂ patterns.</Text>
    </Box>
  );
};

export default Predictions;
