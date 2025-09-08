import { Person } from "@mui/icons-material";
import {
  Container,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  TextField,
  Typography,
} from "@mui/material";
import React from "react";

type User = {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
};

export default function Component() {
  const [users, setUsers] = React.useState<User[]>([]);
  const [loading, setLoading] = React.useState<boolean>(false);

  const [value, setValue] = React.useState<string>("");

  const filteredUsers = React.useMemo(
    () =>
      users.filter((user) => {
        const scrubbedValue = value.toLowerCase().trim();

        return (
          user.name.toLowerCase().includes(scrubbedValue) ||
          user.email.toLowerCase().includes(scrubbedValue) ||
          user.phone.toLowerCase().includes(scrubbedValue)
        );
      }),
    [users, value]
  );

  React.useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );
        const data = await response.json();
        setUsers(data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <Container sx={{ my: 2 }}>
      <Typography variant="h1" fontSize="2rem" fontWeight={400}>
        Users
      </Typography>
      <TextField
        variant="filled"
        margin="normal"
        label="Search"
        placeholder="Find a user..."
        autoComplete="off"
        autoFocus
        fullWidth
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
      <List>
        {loading ? (
          <Typography fontStyle="italic">Loading...</Typography>
        ) : (
          filteredUsers.map((user) => (
            <ListItem key={user.id}>
              <ListItemIcon>
                <Person />
              </ListItemIcon>
              <ListItemText
                primary={user.name}
                secondary={[user.email, user.phone].filter((e) => e).join(", ")}
              />
            </ListItem>
          ))
        )}
      </List>
    </Container>
  );
}
