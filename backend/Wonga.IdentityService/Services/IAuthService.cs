using Wonga.IdentityService.DTOs;

namespace Wonga.IdentityService.Services;

public interface IAuthService
{
    Task<string> RegisterAsync(RegisterRequest request);
    Task<string> LoginAsync(LoginRequest request);
    Task<UserResponse?> GetUserDetailsAsync(Guid userId);
}
