import { Box, Text } from "@chakra-ui/react";

export default function MetricCard({ title, value }) {
  return (
    <Box p={5} bg="white" rounded="xl" shadow="md" border="1px solid #d9f2e6">
      <Text fontSize="xl" fontWeight="bold">{title}</Text>
      <Text fontSize="2xl" color="green.600">{value}</Text>
    </Box>
  );
}
