export const themeStyles = {
  header: {
    background: "rgba(255,255,255,0.8)",
    color: "#004D40",
    padding: "12px 20px",
    backdropFilter: 'blur(6px)'
  },
  pageBackground: {
    background: "linear-gradient(135deg, #E0F7FA 0%, #E8F5E9 100%)",
    minHeight: "100vh",
  },
  title: {
    color: "#00796B",
    marginBottom: "10px",
    fontWeight: 800,
    fontSize: '2.6rem'
  },
  subtitle: {
    color: "#78909C",
    marginBottom: "30px",
  },
  inputGroup: {
    textAlign: "left",
    marginBottom: "20px",
    width: "100%",
  },
  row: {
    display: "flex",
    gap: "20px",
  },
  label: {
    display: "block",
    marginBottom: "8px",
    fontWeight: "600",
    color: "#546E7A",
  },
  input: {
    width: "100%",
    padding: "14px",
    borderRadius: "10px",
    border: "1px solid #B2DFDB", // Bordure vert d'eau très claire
    fontSize: "1rem",
    background: "#FFFFFF", // Fond blanc
    outline: "none",
    boxSizing: 'border-box',
    color: '#37474F',
    transition: 'border-color 0.2s, box-shadow 0.2s',
  },
  button: {
    width: "auto", // Largeur automatique
    padding: "14px 40px", // Moins large
    marginTop: "10px", // Moins d'espace
    borderRadius: "10px",
    border: "none",
    background: "#024071ff", // Vert d'eau douce uni
    color: "white",
    fontSize: "1rem", // Taille de police réduite
    fontWeight: "600",
    cursor: "pointer",
    boxShadow: "0 4px 15px rgba(77, 182, 172, 0.2)",
    transition: "transform 0.2s, background-color 0.2s",
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '40px 20px',
    textAlign: 'center'
  }
};