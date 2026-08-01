# Contributing to GLIMMER

Thank you for your interest in contributing to **GLIMMER**! We welcome contributions from developers, designers, and heritage craft advocates worldwide.

---

## 🎨 Design System & Coding Guidelines

1. **Strict Design Tokens**: All visual styling must use CSS Variables defined in `src/styles/tokens.css`. Direct hardcoded hex colors or arbitrary pixel values are prohibited.
2. **React Component Conventions**:
   - Functional components with React hooks.
   - Use CSS Modules (`[Component].module.css`) for component-specific styles.
   - Ensure all image elements use `<SmartImage />` or include error fallback handling.
3. **Python & FastAPI Conventions**:
   - PEP 8 coding standards.
   - Pydantic V2 schemas for request/response validation.
   - SQLAlchemy 2.0 async syntax (`select()`, `selectinload()`).

---

## 🌿 Git Branch & Commit Conventions

### Branch Naming
- `feature/feature-name` (e.g. `feature/ar-altar-preview`)
- `bugfix/issue-description` (e.g. `bugfix/cart-stock-overflow`)
- `docs/documentation-update` (e.g. `docs/api-guide-update`)

### Commit Message Format
We follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

```
feat(cart): add stock validation warning before checkout
fix(context): wrap notification provider inside auth provider
docs(readme): add system architecture diagram
style(hero): update gold accent glow shadow tokens
```

---

## 🚀 Pull Request Process

1. Fork the repository and create a new branch from `main`.
2. Ensure `npm run build` completes with 0 errors.
3. Ensure `python backend/test_week10b_commerce.py` passes all 7/7 test cases.
4. Submit a Pull Request detailing the changes made, verification steps, and screenshot/video previews.
