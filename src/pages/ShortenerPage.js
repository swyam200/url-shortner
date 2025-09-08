import { useState } from "react";
import {
  Container,
  TextField,
  Button,
  Typography,
  Box,
  Grid,
  Paper,
  Divider,
  Link,
} from "@mui/material";
import { generateShortcode } from "../utils/urlUtils";
import { logEvent } from "../utils/logger";
import { isValidUrl } from "../utils/validateUrl";

export default function ShortenerPage() {
  const [urls, setUrls] = useState([{ longUrl: "", validity: "", shortcode: "" }]);
  const [results, setResults] = useState([]);

  const handleChange = (index, field, value) => {
    const updated = [...urls];
    updated[index][field] = value;
    setUrls(updated);
  };

  const addRow = () => {
    setUrls([...urls, { longUrl: "", validity: "", shortcode: "" }]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const existing = JSON.parse(localStorage.getItem("shortenedUrls") || "[]");
    const newResults = [];

    urls.forEach((urlData) => {
      if (!urlData.longUrl) return;

      // ✅ URL validation
      if (!isValidUrl(urlData.longUrl)) {
        alert("Invalid link. Please enter a valid http/https URL.");
        return;
      }

      // Use custom shortcode or generate one
      let code = urlData.shortcode || generateShortcode();
      while (existing.find((item) => item.shortcode === code)) {
        code = generateShortcode();
      }

      const validityMinutes = urlData.validity
        ? parseInt(urlData.validity, 10)
        : 30;

      const createdAt = Date.now();
      const expiresAt = createdAt + validityMinutes * 60 * 1000;

      const record = {
        longUrl: urlData.longUrl,
        shortcode: code,
        createdAt,
        expiresAt,
        clicks: [],
      };

      existing.push(record);
      newResults.push(record);

      // ✅ log event
      logEvent("URL_CREATED", { longUrl: urlData.longUrl, shortcode: code });
    });

    localStorage.setItem("shortenedUrls", JSON.stringify(existing));
    setResults(newResults);
    setUrls([{ longUrl: "", validity: "", shortcode: "" }]); // reset form
  };

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        URL Shortener
      </Typography>

      <form onSubmit={handleSubmit}>
        {urls.map((urlData, i) => (
          <Paper key={i} sx={{ p: 2, mb: 2 }}>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Long URL"
                  fullWidth
                  value={urlData.longUrl}
                  onChange={(e) => handleChange(i, "longUrl", e.target.value)}
                />
              </Grid>
              <Grid item xs={6} sm={3}>
                <TextField
                  label="Validity (min)"
                  fullWidth
                  value={urlData.validity}
                  onChange={(e) => handleChange(i, "validity", e.target.value)}
                />
              </Grid>
              <Grid item xs={6} sm={3}>
                <TextField
                  label="Custom Shortcode"
                  fullWidth
                  value={urlData.shortcode}
                  onChange={(e) => handleChange(i, "shortcode", e.target.value)}
                />
              </Grid>
            </Grid>
          </Paper>
        ))}

        <Box sx={{ display: "flex", gap: 2 }}>
          <Button type="button" variant="outlined" onClick={addRow}>
            + Add Row
          </Button>
          <Button type="submit" variant="contained" color="primary">
            Shorten
          </Button>
        </Box>
      </form>

      {results.length > 0 && (
        <>
          <Divider sx={{ my: 4 }} />
          <Typography variant="h5" gutterBottom>
            Shortened URLs:
          </Typography>
          {results.map((r, i) => (
            <Paper key={i} sx={{ p: 2, mt: 2 }}>
              <Typography>
                Short URL:{" "}
                <Link href={`/${r.shortcode}`} target="_blank" rel="noreferrer">
                  {`${window.location.origin}/${r.shortcode}`}
                </Link>
              </Typography>
              <Typography>
                Valid for: {(r.expiresAt - r.createdAt) / 60000} minutes
              </Typography>
            </Paper>
          ))}
        </>
      )}
    </Container>
  );
}
