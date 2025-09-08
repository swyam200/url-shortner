import { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

export default function StatsPage() {
  const [urls, setUrls] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("shortenedUrls") || "[]");
    setUrls(stored);
  }, []);

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Statistics
      </Typography>

      {urls.length === 0 ? (
        <Typography>No shortened URLs yet.</Typography>
      ) : (
        <Paper sx={{ p: 2 }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Short URL</TableCell>
                <TableCell>Original URL</TableCell>
                <TableCell>Created</TableCell>
                <TableCell>Expires</TableCell>
                <TableCell>Clicks</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {urls.map((u, i) => (
                <TableRow key={i}>
                  <TableCell>
                    {`http://localhost:3000/${u.shortcode}`}
                  </TableCell>
                  <TableCell>{u.longUrl}</TableCell>
                  <TableCell>
                    {new Date(u.createdAt).toLocaleString()}
                  </TableCell>
                  <TableCell>
                    {new Date(u.expiresAt).toLocaleString()}
                  </TableCell>
                  <TableCell>{u.clicks.length}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          {urls.map((u, i) => (
            <Accordion key={i} sx={{ mt: 2 }}>
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography>
                  Click Details for{" "}
                  <strong>{`http://localhost:3000/${u.shortcode}`}</strong>
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                {u.clicks.length === 0 ? (
                  <Typography>No clicks yet.</Typography>
                ) : (
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell>Timestamp</TableCell>
                        <TableCell>Source</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {u.clicks.map((c, j) => (
                        <TableRow key={j}>
                          <TableCell>
                            {new Date(c.time).toLocaleString()}
                          </TableCell>
                          <TableCell>{c.source}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </AccordionDetails>
            </Accordion>
          ))}
        </Paper>
      )}
    </Container>
  );
}
