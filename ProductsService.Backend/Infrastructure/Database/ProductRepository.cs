using Microsoft.EntityFrameworkCore;
using ProductsService.Models;


namespace ProductsService.Infrastructure.Database
{
    public class ProductRepository(AppDbContext context)
    {
        private readonly AppDbContext _context = context;

        public Product? AddProduct(ProductDTO dto)
        {
            var existing = _context.Products
                .FirstOrDefault(p => p.SKU.ToLower() == dto.SKU.ToLower());

            if (existing != null)
                return null;

            var product = new Product {
                Id = Guid.NewGuid(),
                Name = dto.Name,
                Price = dto.Price,
                SKU = dto.SKU
            };

            _context.Products.Add(product);
            _context.SaveChanges();

            return product;
        }


        public List<Product> GetAllProducts()
        {
            return _context.Products
                 .OrderBy(p => p.Name)
                 .ToList();
        }

        public Product? GetProductById(Guid id)
        {
            return _context.Products.Find(id);
        }

        public Product? UpdateProduct(Guid id, ProductDTO dto)
        {
            var product = _context.Products.FirstOrDefault(p => p.Id == id);

            if (product == null)
                return null;

            var existingSku = _context.Products
                .FirstOrDefault(p => p.SKU.ToLower() == dto.SKU.ToLower() && p.Id != id);

            if (existingSku != null)
                throw new InvalidOperationException("SKU already exists for another product.");

            product.Name = dto.Name;
            product.Price = dto.Price;
            product.SKU = dto.SKU;

            _context.Products.Update(product);
            _context.SaveChanges();

            return product;
        }

        public Product? DeleteProduct(Guid id)
        {
            var product = _context.Products.Find(id);

            if (product == null)
                return null;

            _context.Products.Remove(product);
            _context.SaveChanges();

            return product;
        }
    }
}
