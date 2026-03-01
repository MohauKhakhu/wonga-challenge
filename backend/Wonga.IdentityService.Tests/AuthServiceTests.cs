using FluentAssertions;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Wonga.IdentityService.Data;
using Wonga.IdentityService.DTOs;
using Wonga.IdentityService.Services;

namespace Wonga.IdentityService.Tests;

public class AuthServiceTests
{
    private AppDbContext GetDbContext()
    {
        var options = new DbContextOptionsBuilder<AppDbContext>()
            .UseInMemoryDatabase(databaseName: Guid.NewGuid().ToString())
            .Options;
        return new AppDbContext(options);
    }

    private IConfiguration GetConfiguration()
    {
        var inMemorySettings = new Dictionary<string, string> {
            {"Jwt:Key", "superSecretKey1234567890superSecretKey1234567890"},
            {"Jwt:Issuer", "TestIssuer"},
            {"Jwt:Audience", "TestAudience"}
        };
        return new ConfigurationBuilder()
            .AddInMemoryCollection(inMemorySettings)
            .Build();
    }

    [Fact]
    public async Task RegisterAsync_ShouldCreateUserAndReturnToken()
    {
        // Arrange
        var dbContext = GetDbContext();
        var configuration = GetConfiguration();
        var authService = new AuthService(dbContext, configuration);

        var request = new RegisterRequest
        {
            FirstName = "John",
            LastName = "Doe",
            Email = "john@example.com",
            Password = "Password123"
        };

        // Act
        var token = await authService.RegisterAsync(request);

        // Assert
        token.Should().NotBeNullOrEmpty();
        dbContext.Users.Should().ContainSingle(u => u.Email == "john@example.com");
    }

    [Fact]
    public async Task LoginAsync_ShouldReturnToken_WhenCredentialsAreValid()
    {
        // Arrange
        var dbContext = GetDbContext();
        var configuration = GetConfiguration();
        var authService = new AuthService(dbContext, configuration);

        await authService.RegisterAsync(new RegisterRequest
        {
            FirstName = "Jane",
            LastName = "Doe",
            Email = "jane@example.com",
            Password = "Password123"
        });

        var loginRequest = new LoginRequest
        {
            Email = "jane@example.com",
            Password = "Password123"
        };

        // Act
        var token = await authService.LoginAsync(loginRequest);

        // Assert
        token.Should().NotBeNullOrEmpty();
    }
}
