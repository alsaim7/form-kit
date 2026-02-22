# Form Kit 🚀

A powerful, lightweight React form hook with built-in validation, loading states, and snackbar notifications. Zero dependencies - only React!

## 📦 Installation

```bash
npm install https://github.com/alsaim7/form-kit.git
```

## 🎯 Features

- ✅ Zero dependencies (only React)
- ✅ Built-in validation with required fields
- ✅ Custom validator functions
- ✅ Loading states for async submissions
- ✅ Touched field tracking (show errors only after interaction)
- ✅ Built-in snackbar/alert system
- ✅ TypeScript ready
- ✅ Material-UI compatible

## 🚀 Quick Start

```jsx
import { useForm } from "form-kit";

function LoginForm() {
  const {
    values,
    errors,
    touched,
    loading,
    snackbar,
    handleChange,
    handleSubmit,
    closeSnackbar
  } = useForm({
    initialValues: {
      email: "",
      password: ""
    },
    
    required: ["email", "password"],
    
    validators: {
      email: (value) => {
        if (!value.includes("@")) return "Invalid email";
        return null;
      },
      password: (value) => {
        if (value.length < 6) return "Password too short";
        return null;
      }
    },
    
    onSubmit: async (formData) => {
      // Your API call here
      const response = await fetch("/api/login", {
        method: "POST",
        body: JSON.stringify(formData)
      });
      
      if (!response.ok) {
        throw new Error("Login failed");
      }
      
      return response.json();
    }
  });

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input
          name="email"
          value={values.email}
          onChange={handleChange}
          placeholder="Email"
        />
        {touched.email && errors.email && (
          <span style={{ color: "red" }}>{errors.email}</span>
        )}
        
        <input
          name="password"
          type="password"
          value={values.password}
          onChange={handleChange}
          placeholder="Password"
        />
        {touched.password && errors.password && (
          <span style={{ color: "red" }}>{errors.password}</span>
        )}
        
        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
      
      {/* Snackbar for feedback */}
      {snackbar.open && (
        <div style={{
          position: "fixed",
          bottom: 20,
          right: 20,
          padding: 10,
          background: snackbar.severity === "success" ? "#4caf50" : "#f44336",
          color: "white",
          borderRadius: 4
        }}>
          {snackbar.message}
          <button onClick={closeSnackbar}>×</button>
        </div>
      )}
    </>
  );
}
```

## 📚 API Reference

### Parameters (Input)

| Parameter | Type | Description | Required |
|-----------|------|-------------|----------|
| `initialValues` | `object` | Starting values for all form fields | ✅ Yes |
| `required` | `string[]` | Array of field names that must be filled | ❌ No |
| `validators` | `object` | Custom validation functions per field | ❌ No |
| `onSubmit` | `async function` | Form submission handler | ✅ Yes |

### Validators Object

Each validator receives:
- `value` - Current field value
- `allValues` - All form values (for cross-field validation)

```jsx
validators: {
  email: (value) => {
    if (!value.includes("@")) return "Must contain @";
    return null;
  },
  
  confirmPassword: (value, allValues) => {
    if (value !== allValues.password) {
      return "Passwords don't match";
    }
    return null;
  }
}
```

### Return Values (Output)

| Return | Type | Description |
|--------|------|-------------|
| `values` | `object` | Current form values |
| `errors` | `object` | Validation error messages |
| `touched` | `object` | Fields that have been interacted with |
| `formError` | `string` | Global form error message |
| `loading` | `boolean` | Form is currently submitting |
| `snackbar` | `object` | Snackbar state (`open`, `message`, `severity`) |
| `handleChange` | `function` | Change handler for inputs |
| `handleSubmit` | `function` | Submit handler for form |
| `closeSnackbar` | `function` | Close the snackbar |
| `resetForm` | `function` | Reset to initial values |
| `setValues` | `function` | Manually update values |

## 💡 Examples

### Basic Form
```jsx
const { values, handleChange, handleSubmit } = useForm({
  initialValues: { name: "" },
  onSubmit: async (data) => console.log(data)
});
```

### With Validation
```jsx
const { values, errors, touched, handleChange } = useForm({
  initialValues: { email: "" },
  validators: {
    email: (v) => !v.includes("@") && "Invalid email"
  },
  onSubmit: async (data) => {}
});
```

### With Material-UI
```jsx
import { TextField, Button, Snackbar, Alert } from "@mui/material";

function MUIForm() {
  const form = useForm({
    initialValues: { name: "", email: "" },
    required: ["name", "email"],
    onSubmit: async (data) => {
      await api.post("/user", data);
    }
  });

  return (
    <form onSubmit={form.handleSubmit}>
      <TextField
        name="name"
        value={form.values.name}
        onChange={form.handleChange}
        error={form.touched.name && !!form.errors.name}
        helperText={form.touched.name && form.errors.name}
      />
      
      <Button type="submit" disabled={form.loading}>
        Submit
      </Button>
      
      <Snackbar open={form.snackbar.open} onClose={form.closeSnackbar}>
        <Alert severity={form.snackbar.severity}>
          {form.snackbar.message}
        </Alert>
      </Snackbar>
    </form>
  );
}
```

## 🧪 Complete Registration Example

```jsx
import { useForm } from "form-kit";

function RegisterForm() {
  const form = useForm({
    initialValues: {
      username: "",
      email: "",
      password: "",
      confirmPassword: ""
    },
    
    required: ["username", "email", "password", "confirmPassword"],
    
    validators: {
      email: (v) => !v.includes("@") ? "Invalid email" : null,
      password: (v) => v.length < 6 ? "Min 6 characters" : null,
      confirmPassword: (v, all) => 
        v !== all.password ? "Passwords don't match" : null
    },
    
    onSubmit: async (data) => {
      const { confirmPassword, ...submitData } = data;
      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(submitData)
      });
      
      if (!response.ok) {
        throw new Error("Registration failed");
      }
      
      return response.json();
    }
  });

  // Your JSX here
}
```

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📝 License

MIT © [Al Saim Shakeel](https://github.com/alsaim7)

## 👨‍💻 Author

**Al Saim Shakeel**
- GitHub: [@alsaim7](https://github.com/alsaim7)

## 🙏 Support

If you found this helpful, please give it a ⭐ on GitHub!
```

This README includes:
- ✅ Clear installation instructions with your GitHub link
- ✅ Your name as author
- ✅ Complete API reference
- ✅ Multiple examples (basic, validation, MUI)
- ✅ Professional formatting
- ✅ Badges and emojis for visual appeal
- ✅ License and contributing sections

Just copy and paste this into your `README.md` file! 🎉
