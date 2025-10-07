using Microsoft.EntityFrameworkCore;
using ProductsService.Models;


namespace ProductsService.Infrastructure.Database
{
    public class ProductRepository(AppDbContext context)
    {
        private readonly AppDbContext _context = context;

        public Product AddProduct(ProductDTO dto)
        {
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

        public Product? UpdateProduct(Guid id, ProductDTO newProduct)
        {
            var existingProduct = _context.Products.Find(id);

            if (existingProduct == null)
                return null;

            existingProduct.Name = newProduct.Name;
            existingProduct.Price = newProduct.Price;
            existingProduct.SKU = newProduct.SKU;

            _context.SaveChanges();

            return existingProduct;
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
