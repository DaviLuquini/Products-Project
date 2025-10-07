using Microsoft.EntityFrameworkCore;
using ProductsService.Models;

namespace ProductsService.Infrastructure.Database
{
    public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
    {
        public DbSet<Product> Products { get; set; }
    }
}

