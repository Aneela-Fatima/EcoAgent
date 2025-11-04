import { extendTheme } from "@chakra-ui/react";

const theme = extendTheme({
  styles: {
    global: {
      body: {
        bg: "green.50",
        color: "gray.800",
      },
    },
  },
  colors: {
    brand: {
      500: "#2F855A",
    },
  },
});

export default theme;
