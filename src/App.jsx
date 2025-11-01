import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from "@mui/material";

function App() {
  const [open, setOpen] = useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div">
            My Material UI App
          </Typography>
        </Toolbar>
      </AppBar>

      <Container style={{ marginTop: "2rem" }}>
        <Typography variant="h5" gutterBottom>
          Добро пожаловать в наше приложение!
        </Typography>
        <Button variant="contained" color="primary" onClick={handleClickOpen}>
          открыть диалоговое окно
        </Button>
      </Container>

      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Использовать Material UI?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Это простая Панель Управления с использованием Material UI. Вы
            можете закрыть её или сохранить изменения.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} color="primary">
            ОТМЕНА
          </Button>
          <Button onClick={handleClose} color="primary" autoFocus>
            ОТПРАВИТЬ
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}

export default App;
