import React, { useContext, useState } from 'react';
import Thumbnail from './Thumbnail';
import Box from '@mui/material/Box';
import styled from 'styled-components';
import { Button } from '@mui/material';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import { PresentationsContext } from '../PresentationsContext';

const thumbnail = 'data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0idXRmLTgiPz4KPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnN2Zz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiAgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIiB4bWxuczpjYz0iaHR0cDovL2NyZWF0aXZlY29tbW9ucy5vcmcvbnMjIiB4bWxuczpkYz0iaHR0cDovL3B1cmwub3JnL2RjL2VsZW1lbnRzLzEuMS8iICB3aWR0aD0iMjU2cHgiIGhlaWdodCA9ICIyNTZweCIgdmlld0JveD0iMCAwIDI1NiAyNTYiPjxtZXRhZGF0YSBpZD0ibGljZW5zZSI+PHJkZjpSREY+PGNjOldvcmsgcmRmOmFib3V0PSIiPjxkYzpmb3JtYXQ+aW1hZ2Uvc3ZnK3htbDwvZGM6Zm9ybWF0PjxkYzp0aXRsZT5vbmUgY29sb3VyIHNpbmdsZSBzb2xpZCBjb2xvciBncmF5IHBsYWluIDI1NngyNTYgIzlkYTBhMDwvZGM6dGl0bGU+PGRjOmNyZWF0b3I+PGNjOkFnZW50PjxkYzp0aXRsZT5odHRwczovL3htcGxlLmNvbTwvZGM6dGl0bGU+PC9jYzpBZ2VudD48L2RjOmNyZWF0b3I+PGRjOnJpZ2h0cz48Y2M6QWdlbnQ+PGRjOnRpdGxlPkF0dHJpYnV0aW9uLU5vbkNvbW1lcmNpYWwtTm9EZXJpdmF0aXZlcyA0LjAgSW50ZXJuYXRpb25hbCAoQ0MgQlktTkMtTkQgNC4wKTwvZGM6dGl0bGU+PC9jYzpBZ2VudD48L2RjOnJpZ2h0cz48ZGM6cHVibGlzaGVyPjxjYzpBZ2VudD48ZGM6dGl0bGU+aHR0cHM6Ly94bXBsZS5jb208L2RjOnRpdGxlPjwvY2M6QWdlbnQ+PC9kYzpwdWJsaXNoZXI+PGRjOmlkZW50aWZpZXI+aHR0cHM6Ly94bXBsZS5jb20vd2FsbHBhcGVyL29uZS1jb2xvdXItc2luZ2xlLXNvbGlkLWNvbG9yLWdyYXktcGxhaW4tMjU2eDI1Ni1jLTlkYTBhMC1mLTI0LWltYWdlLzwvZGM6aWRlbnRpZmllcj48ZGM6c291cmNlPmh0dHBzOi8veG1wbGUuY29tL3dhbGxwYXBlci9vbmUtY29sb3VyLXNpbmdsZS1zb2xpZC1jb2xvci1ncmF5LXBsYWluLTI1NngyNTYtYy05ZGEwYTAtZi0yNC1pbWFnZS88L2RjOnNvdXJjZT48ZGM6c3ViamVjdD48cmRmOkJhZz48cmRmOmxpPm9uZSBjb2xvdXIgc2luZ2xlIHNvbGlkIGNvbG9yIGdyYXkgcGxhaW4gMjU2eDI1NiAjOWRhMGEwPC9yZGY6bGk+PC9yZGY6QmFnPjwvZGM6c3ViamVjdD48ZGM6ZGVzY3JpcHRpb24+b25lIGNvbG91ciBzaW5nbGUgc29saWQgY29sb3IgZ3JheSBwbGFpbiAyNTZ4MjU2ICM5ZGEwYTA8L2RjOmRlc2NyaXB0aW9uPjxjYzpsaWNlbnNlIHJkZjpyZXNvdXJjZT0iaHR0cDovL2NyZWF0aXZlY29tbW9ucy5vcmcvbGljZW5zZXMvYnktbmMtbmQvNC4wLyIgLz48L2NjOldvcms+PGNjOkxpY2Vuc2UgcmRmOmFib3V0PSJodHRwOi8vY3JlYXRpdmVjb21tb25zLm9yZy9saWNlbnNlcy9ieS1uYy1uZC80LjAvIj48Y2M6cGVybWl0cyByZGY6cmVzb3VyY2U9Imh0dHA6Ly9jcmVhdGl2ZWNvbW1vbnMub3JnL25zI1JlcHJvZHVjdGlvbiIgLz48Y2M6cGVybWl0cyByZGY6cmVzb3VyY2U9Imh0dHA6Ly9jcmVhdGl2ZWNvbW1vbnMub3JnL25zI0Rpc3RyaWJ1dGlvbiIgLz48Y2M6cmVxdWlyZXMgcmRmOnJlc291cmNlPSJodHRwOi8vY3JlYXRpdmVjb21tb25zLm9yZy9ucyNOb3RpY2UiIC8+PGNjOnJlcXVpcmVzIHJkZjpyZXNvdXJjZT0iaHR0cDovL2NyZWF0aXZlY29tbW9ucy5vcmcvbnMjQXR0cmlidXRpb24iIC8+PGNjOnByb2hpYml0cyByZGY6cmVzb3VyY2U9Imh0dHA6Ly9jcmVhdGl2ZWNvbW1vbnMub3JnL25zI0NvbW1lcmNpYWxVc2UiIC8+PC9jYzpMaWNlbnNlPjwvcmRmOlJERj48L21ldGFkYXRhPjx0aXRsZSBpZD0ic3ZndGl0bGUiPm9uZSBjb2xvdXIgc2luZ2xlIHNvbGlkIGNvbG9yIGdyYXkgcGxhaW4gMjU2eDI1NiAjOWRhMGEwPC90aXRsZT48ZGVzYz5vbmUgY29sb3VyIHNpbmdsZSBzb2xpZCBjb2xvciBncmF5IHBsYWluIDI1NngyNTYgIzlkYTBhMDwvZGVzYz48c3R5bGUgdHlwZT0idGV4dC9jc3MiID48IVtDREFUQVsueHtmb250OjIwcHggdmVyZGFuYTtmaWxsOiNmZmY7c3Ryb2tlOiM1NTU7c3Ryb2tlLXdpZHRoOjIwcHg7b3BhY2l0eTowLjM1O30ub3tzdHJva2U6bm9uZTtvcGFjaXR5OjAuMDE7fV1dPjwvc3R5bGU+PHBhdGggZmlsbD0iIzlkYTBhMCIgZD0iTTAgMEgyNTZWMjU2SDB6Ii8+PHBhdGggY2xhc3M9InggbyIgZD0iTTUgNWgydjFINnYxaDF2MUg1ek00IDNoNHYxaDF2NUg4djFINFY5SDNWNGgxdjVoNFY0SDR6bTcgMWgxdjJoMVY0aDF2MmgtMXYxaDF2MmgtMVY3aC0xdjJoLTFWN2gxVjZoLTF6bTQgMGg1djVoLTFWNWgtMXY0aC0xVjVoLTF2NGgtMXptNiAwaDNsLTEgMWgtMXYzaDFWNWwxLTF2NWgtMnYyaC0xem00LTJoMXY2aDF2MWgtMnptMyAyaDNsLTEgMWgtMXYxaDFWNWwxLTF2M2gtMnYxaDJ2MWgtM1Y0em00IDRoMXYxaC0xem0yLTRoM3YxaC0ydjNoMnYxaC0zem00IDBoM3Y1aC0zbDEtMWgxVjVoLTF2M2wtMSAxem00IDBoNXY1aC0xVjVoLTF2NGgtMVY1aC0xdjRoLTF6Ii8+PHRleHQgeD0iNCIgeT0iMjUwIiBjbGFzcz0ieCBvIj54bXBsZS5jb208L3RleHQ+PGEgeGxpbms6aHJlZj0iaHR0cHM6Ly94bXBsZS5jb20iPjx0ZXh0IHRleHQtYW5jaG9yPSJlbmQiIHg9IjI0NiIgeT0iMjIiIGNsYXNzPSJ4IG8iPnhtcGxlLmNvbTwvdGV4dD48L2E+PGEgeGxpbms6aHJlZj0iaHR0cHM6Ly94bXBsZS5jb20iPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDIxMSwyNDkpIHNjYWxlKDAuMDA3MjI0ODg4MzIpIiBpZD0iYSIgY2xhc3M9IngiPjxwYXRoIGQ9Im05MzcgMzY3bC0xODYtMjIzYy01LTUtNy0xMi03LTIwYzAtOCAzLTE2IDktMjFjNi02IDEzLTkgMjItOWM4IDAgMTUgMyAyMSA5bDE4MSAyMTZsMTgwLTIxNmM3LTYgMTQtOSAyMi05YzkgMCAxNiAzIDIyIDljNiA2IDkgMTMgOSAyMmMwIDgtMyAxNS03IDIwbC0xODcgMjIzbDE4OCAyMjVjNCA2IDYgMTIgNiAxOWMwIDktMyAxNi05IDIyYy02IDYtMTMgOS0yMiA5Yy04IDAtMTUtMy0yMC05bC0xODItMjE3bC0xODIgMjE3Yy01IDYtMTIgOS0yMCA5Yy05IDAtMTYtMy0yMi05Yy02LTYtOS0xMy05LTIxYzAtNyAyLTEzIDYtMTh6bTQxMiAyNDRjMCA5LTMgMTYtOSAyMmMtNiA2LTEzIDktMjIgOWMtOCAwLTE1LTMtMjEtOWMtNi02LTktMTMtOS0yMXYtNDg2YzAtOCAzLTE2IDktMjFjNi02IDEzLTkgMjEtOWM5IDAgMTYgMyAyMiA5YzYgNiA5IDEzIDkgMjJ2MzNjNDktNDIgMTAwLTYzIDE1Mi02M2M1OCAwIDEwOCAyMSAxNTAgNjNjMTAgMTAgMjEgMjMgMzIgMzhjMTEtMTUgMjItMjggMzItMzhjNDItNDIgOTItNjIgMTUwLTYyYzU5IDAgMTA5IDIxIDE1MSA2M2M0MSA0MSA2MiA5MiA2MiAxNTB2MzA0YzAgOS0zIDE2LTkgMjJjLTYgNi0xMyA5LTIyIDljLTggMC0xNS0zLTIxLTljLTYtNi05LTEzLTktMjF2LTMwNGMwLTQyLTE1LTc4LTQ1LTEwN2MtMzAtMzAtNjUtNDUtMTA3LTQ1Yy00MSAwLTc3IDE1LTEwNyA0NWMtMzAgMzAtNDUgNjUtNDUgMTA3diAzMDRjMCA5LTMgMTYtOSAyMmMtNiA2LTEzIDktMjEgOWMtOSAwLTE2LTMtMjItOWMtNi02LTktMTMtOS0yMXYtMzA0YzAtNDItMTQtNzgtNDQtMTA3Yy0zMC0zMC02Ni00NS0xMDctNDVjLTQyIDAtNzggMTUtMTA4IDQ1Yy0yOSAzMC00NCA2NS00NCAxMDd6bTg2MS0yNDNjMCA1OSAyMSAxMDkgNjMgMTUwYzQxIDQyIDkxIDYzIDE1MCA2M2M1OSAwIDEwOS0yMSAxNTAtNjJjNDItNDEgNjItOTEgNjItMTUwYzAtNTktMjAtMTA5LTYyLTE1MGMtNDEtNDItOTEtNjItMTUwLTYyYy01OSAwLTEwOSAyMS0xNTAgNjNjLTQyIDQyLTYzIDkyLTYzIDE1MHptMCA0NzhjMCA5LTMgMTYtOSAyMmMtNiA1LTEzIDgtMjEgOGMtOSAwLTE2LTMtMjItOGMtNi02LTgtMTMtOC0yMnYtNDc3YzAtNzUgMjYtMTQwIDgwLTE5M2M1My01MyAxMTctODAgMTkzLTgwYzc1IDAgMTQwIDI3IDE5MyA4MGM1NCA1MyA4MCAxMTggODAgMTkzYzAgNzYtMjYgMTQwLTgwIDE5M2MtNTMgNTMtMTE4IDgwLTE5MyA4MGMtNzYgMC0xNDAtMjctMTkzLTgwbC0yMC0xOXptNTY4LTk1NmMwLTggMy0xNiA5LTIxYzYtNiAxMy05IDIxLTljOSAwIDE2IDMgMjIgOWM2IDYgOSAxMyA5IDIxdjY5MWg1MGM5IDAgMTYgMyAyMiA5YzYgNiA5IDEzIDkgMjJjMCA5LTMgMTYtOSAyMmMtNiA2LTEzIDktMjIgOWgtODFjLTggMC0xNS0zLTIxLTljLTYtNi05LTEzLTktMjF6bTcxNiA0NDhjLTktNDgtMzAtODktNjEtMTIwYy00Mi00Mi05Mi02Mi0xNTEtNjJjLTU4IDAtMTA4IDIxLTE1MCA2M2MtMzEgMzEtNTIgNzEtNjIgMTIwem0tNTYgMTg2YzkgMCAxNiAzIDIyIDljNSA2IDggMTMgOCAyMmMwIDgtMiAxNS03IDIxYy01MSA0NC0xMTEgNjYtMTc5IDY2Yy03NSAwLTE0MC0yNy0xOTMtODBjLTUzLTUzLTgwLTExOC04MC0xOTNjMC03NSAyNy0xNDAgODAtMTkzYzUzLTUzIDExOC04MCAxOTMtODBjNzYgMCAxNDAgMjcgMTk0IDgwYzUzIDUzIDgwIDExOCA4MCAxOTNjMCA5LTMgMTYtOSAyMmMtNiA2LTEzIDktMjIgOWgtNDU1YzEwIDQ5IDMxIDg5IDYyIDEyMGM0MiA0MiA5MiA2MyAxNTAgNjNjMjcgMCA1Mi00IDc1LTEzYzIyLTkgNDMtMjEgNjItMzdjNi00IDEyLTcgMTktN3ptMzA3IDY3YzAgMTQtNSAyNi0xNSAzNmMtOSAxMC0yMSAxNS0zNiAxNWMtMTQgMC0yNi01LTM2LTE1Yy05LTEwLTE0LTIyLTE0LTM2YzAtMTQgNS0yNiAxNC0zNmMxMC0xMCAyMi0xNSAzNi0xNWMxNSAwIDI3IDUgMzYgMTVjMTAgOSAxNSAyMSAxNSAzNnptNTE1LTY4YzggMCAxNSAzIDIxIDljNiA2IDkgMTMgOSAyMmMwIDktMyAxNi05IDIyYy0yNSAyMS01MiAzNy04MyA0OWMtMzAgMTEtNjIgMTctOTUgMTdjLTc2IDAtMTQwLTI3LTE5NC04MGMtNTMtNTMtODAtMTE4LTgwLTE5M2MwLTc1IDI3LTE0MCA4MC0xOTNjNTQtNTMgMTE4LTgwIDE5NC04MGMzMyAwIDY1IDYgOTYgMTdjMzAgMTEgNTcgMjggODIgNDljMyAzIDUgNyA3IDExYzMgNCA0IDkgNCAxM2MwIDgtMyAxNi05IDIxYy02IDYtMTMgOS0yMiA5Yy03IDAtMTQtMi0xOS03Yy00MC0zNS04Ni01Mi0xMzktNTJjLTU5IDAtMTA5IDIxLTE1MSA2M2MtNDEgNDEtNjIgOTEtNjIgMTUwYzAgNTkgMjEgMTA5IDYyIDE1MGM0MiA0MiA5MiA2MyAxNTEgNjNjMjUgMCA1MC01IDc0LTE0YzI0LTkgNDYtMjIgNjUtMzhjNS00IDExLTYgMTgtNnptNjYzLTE1NWMwIDc2LTI3IDE0MC04MCAxOTNjLTU0IDUzLTExOCA4MC0xOTMgODBjLTc2IDAtMTQwLTI3LTE5NC04MGMtNTMtNTMtODAtMTE4LTgwLTE5M2MwLTc1IDI3LTE0MCA4MC0xOTNjNTQtNTMgMTE4LTgwIDE5NC04MGM3NSAwIDEzOSAyNyAxOTMgODBjNTMgNTMgODAgMTE4IDgwIDE5M3ptLTI3My0yMTNjLTU5IDAtMTA5IDIxLTE1MSA2M2MtNDIgNDItNjIgOTItNjIgMTUwYzAgNTkgMjAgMTA5IDYyIDE1MGM0MiA0MiA5MiA2MyAxNTEgNjNjNTggMCAxMDgtMjEgMTUwLTYyYzQxLTQxIDYyLTkxIDYyLTE1MGMwLTU5LTIxLTEwOS02Mi0xNTBjLTQyLTQyLTkyLTYyLTE1MC02MnptNDEwIDQ1NmMwIDktMyAxNi05IDIyYy02IDYtMTMgOS0yMiA5Yy04IDAtMTUtMy0yMS05Yy02LTYtOS0xMy05LTIxdi00ODZjMC04IDMtMTYgOS0yMWM2LTYgMTMtOSAyMS05YzkgMCAxNiAzIDIyIDljNiA2IDkgMTMgOSAyMnYzM2M0OS00MiAxMDAtNjMgMTUyLTYzYzU4IDAgMTA4IDIxIDE1MCA2M2MxMCAxMCAyMSAyMyAzMiAzOGMxMS0xNSAyMS0yOCAzMi0zOGM0Mi00MiA5Mi02MiAxNTAtNjJjNTkgMCAxMDkgMjEgMTUxIDYzYzQxIDQxIDYyIDkyIDYyIDE1MHYzMDRjMCA5LTMgMTYtOSAyMmMtNiA2LTEzIDktMjIgOWMtOCAwLTE1LTMtMjEtOWMtNi02LTktMTMtOS0yMXYtMzA0YzAtNDItMTUtNzgtNDUtMTA3Yy0zMC0zMC02NS00NS0xMDctNDVjLTQxIDAtNzcgMTUtMTA3IDQ1Yy0zMCAzMC00NSA2NS00NSAxMDd2IDMwNGMwIDktMyAxNi05IDIyYy02IDYtMTMgOS0yMSA5Yy05IDAtMTYtMy0yMi05Yy02LTYtOS0xMy05LTIxdi0zMDRjMC00Mi0xNC03OC00NC0xMDdjLTMwLTMwLTY2LTQ1LTEwNy00NWMtNDIgMC03OCAxNS0xMDggNDVjLTMwIDMwLTQ0IDY1LTQ0IDEwN3oiLz48L2c+PC9hPjwvc3ZnPgk='

const Board = () => {
  const [open, setOpen] = useState(false);
  const { presentations, setPresentations } = useContext(PresentationsContext)
  const Container = styled.div`
      height: 90vh;
      width: 100vw;
  `;

  const appendPresentation = (presentation) => {
    setPresentations([presentation, ...presentations])
  }

  const addPresentation = (title, desc) => {
    const now = new Date()
    const newPresentation = {
      id: presentations.length + 1,
      title,
      desc,
      theme: undefined,
      createdAt: now.toISOString(),
      modifiedAt: now.toISOString(),
      slides: [],
      thumbnail,
    };
    appendPresentation(newPresentation)
  };

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
      <Container>
          <Box sx={{ height: '100%', transform: 'translateZ(0px)', flexGrow: 1, padding: '20px' }}>
              <div style={{ display: 'flex', gap: '20px', margin: '20px', width: '100vw', flexWrap: 'wrap' }}>
                  <React.Fragment>
                      <Button variant="outlined" onClick={handleClickOpen} sx={{ minWidth: 300, minHeight: 150, border: '2px solid black' }}>
                          Create new presentation
                      </Button>
                      <Dialog
                          open={open}
                          onClose={handleClose}
                          PaperProps={{
                            component: 'form',
                            onSubmit: (event) => {
                              event.preventDefault();
                              const formData = new FormData(event.currentTarget);
                              const formJson = Object.fromEntries(formData.entries());
                              const title = formJson.title;
                              const desc = formJson.desc;
                              addPresentation(title, desc);
                              handleClose();
                            },
                          }}
                      >
                          <DialogTitle>New Presentation</DialogTitle>
                          <DialogContent>
                          <TextField
                              autoFocus
                              required
                              margin="dense"
                              id="name"
                              name="title"
                              label="Title"
                              type="text"
                              fullWidth
                              variant="standard"
                          />
                          <TextField
                              margin="dense"
                              id="name"
                              name="desc"
                              label="Description"
                              type="text"
                              fullWidth
                              variant="standard"
                          />
                          </DialogContent>
                          <DialogActions>
                          <Button onClick={handleClose}>Cancel</Button>
                          <Button type="submit">Create</Button>
                          </DialogActions>
                      </Dialog>
                  </React.Fragment>
                  {presentations.length > 0 && presentations.map((presentation, index) => (
                    <Thumbnail key={index} presentation={presentation}/>
                  ))}
              </div>
          </Box>
      </Container>
  );
}

export default Board;
