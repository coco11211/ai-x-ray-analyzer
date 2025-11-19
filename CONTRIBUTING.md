# Contributing to AI X-Ray Analyzer

Thank you for your interest in contributing to AI X-Ray Analyzer! This document provides guidelines for contributing to the project.

## Code of Conduct

By participating in this project, you agree to maintain a respectful and inclusive environment for all contributors.

## How to Contribute

### Reporting Bugs

If you find a bug, please create an issue with:

1. **Clear title** describing the issue
2. **Detailed description** of the bug
3. **Steps to reproduce** the problem
4. **Expected behavior** vs actual behavior
5. **Screenshots** if applicable
6. **System information**:
   - Windows version
   - Node.js version
   - Application version

### Suggesting Features

Feature suggestions are welcome! Please:

1. Check if the feature already exists or is planned
2. Create an issue with the "enhancement" label
3. Describe the feature and its benefits
4. Explain the use case
5. Provide examples or mockups if possible

### Pull Requests

We welcome pull requests! To contribute code:

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make your changes**
   - Follow the coding style
   - Add comments where necessary
   - Update documentation if needed

4. **Test your changes**
   - Ensure the app builds successfully
   - Test all affected functionality
   - Verify no new bugs are introduced

5. **Commit your changes**
   ```bash
   git commit -m "Add feature: description"
   ```

6. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

7. **Create a Pull Request**
   - Provide a clear description
   - Reference related issues
   - List changes made
   - Include screenshots if UI changes

## Development Guidelines

### Coding Standards

- **TypeScript**: Use TypeScript for all new code
- **Naming**: Use descriptive variable and function names
- **Comments**: Comment complex logic and algorithms
- **Formatting**: Follow existing code style
- **ES6+**: Use modern JavaScript features

### Component Guidelines

For React components:

- Use functional components with hooks
- Keep components focused and single-purpose
- Extract reusable logic to custom hooks
- Use TypeScript interfaces for props

Example:
```typescript
interface MyComponentProps {
  title: string;
  onAction: () => void;
}

const MyComponent: React.FC<MyComponentProps> = ({ title, onAction }) => {
  // Component logic
};
```

### Testing

- Test your changes thoroughly
- Verify on Windows 11
- Check for memory leaks
- Test with various image formats

### Documentation

Update documentation when:
- Adding new features
- Changing existing behavior
- Modifying API or interfaces
- Adding dependencies

## Project Structure

Understand the project structure before contributing:

```
src/
├── main/        # Electron main process
└── renderer/    # React frontend application
```

## Commit Messages

Write clear commit messages:

- Use present tense ("Add feature" not "Added feature")
- Use imperative mood ("Move cursor" not "Moves cursor")
- Reference issues when applicable (#123)
- Keep first line under 50 characters
- Add detailed description if needed

Good examples:
```
Add DICOM file validation (#45)
Fix memory leak in image viewer
Improve AI model performance
Update README with installation steps
```

## Review Process

All pull requests will be reviewed for:

1. Code quality and style
2. Functionality and correctness
3. Performance implications
4. Security considerations
5. Documentation updates
6. Testing coverage

## Getting Help

If you need help:

- Read the documentation
- Check existing issues
- Ask in GitHub Discussions
- Contact maintainers

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

## Recognition

Contributors will be recognized in:
- README.md contributors section
- Release notes
- Project documentation

Thank you for contributing to AI X-Ray Analyzer! 🎉
