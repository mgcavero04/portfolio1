using API.Data;
using Microsoft.EntityFrameworkCore;
using API.Middleware;

// ✅ FIX: Pass the current directory safely inside WebApplicationOptions
var builder = WebApplication.CreateBuilder(new WebApplicationOptions
{
    Args = args,
    ContentRootPath = Directory.GetCurrentDirectory()
});

// Add services to the container.

builder.Services.AddControllers();
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
/*builder.Services.AddDbContext<StoreContext>(opt =>
{
    opt.UseNpgsql(builder.Configuration.GetConnectionString("DefaultConnection")

        sqlOptions =>
        {
            sqlOptions.EnableRetryOnFailure(maxRetryCount: 5,
                maxRetryDelay: TimeSpan.FromSeconds(30));
                errorNumbersToAdd: null);
        }
    );
);*/
builder.Services.AddDbContext<StoreContext>(opt => //Dependency Injection for StoreContext: 1.Register the StoreContext with the DI container, 
{
    opt.UseNpgsql(builder.Configuration.GetConnectionString("DefaultConnection"));//2. Configure it to use PostgreSQL with the connection string from configuration
});//3.Injection: BasketController.cs receives StoreContext context in its constructor (using C# primary-constructor syntax). ASP.NET Core supplies that instance when it creates the controller.


builder.Services.AddCors();
builder.Services.AddTransient<ExceptionMiddleware>();
var app = builder.Build();
app.UseMiddleware<ExceptionMiddleware>();

app.UseDefaultFiles();
app.UseStaticFiles();
// Only redirect to HTTPS locally. 
// Render manages HTTPS automatically at the network edge.
if (app.Environment.IsDevelopment())
{
    app.UseHttpsRedirection();
}
app.UseCors(opt =>
{
    opt.AllowAnyHeader().AllowAnyMethod().AllowCredentials().WithOrigins("https://localhost:3000","https://portfolio1-api.onrender.com");
   

});

app.UseCookiePolicy(); 
app.MapControllers();
app.MapFallbackToController("Index", "Fallback");

// ✅ This will compile perfectly now because top-level statements implicitly support await
await DbInitializer.InitDb(app);

app.Run();
 
