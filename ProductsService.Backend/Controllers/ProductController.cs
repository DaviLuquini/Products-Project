using Microsoft.AspNetCore.Mvc;
using ProductsService.Infrastructure.Database;
using ProductsService.Models;

namespace ProductsService.Controllers;
[ApiController]
[Route("products")]
public class ProductController(ProductRepository repository) : ControllerBase
{
    private readonly ProductRepository _repository = repository;

    [HttpGet]
    public ActionResult<IEnumerable<ProductResponseDTO>> GetProductList()
    {
        var products = _repository.GetAllProducts();

        var result = products.Select(p => new ProductResponseDTO {
            Id = p.Id,
            Name = p.Name,
            SKU = p.SKU,
            Price = p.Price,
            MissingLetter = GetFirstMissingLetter(p.Name)
        });

        return Ok(result);
    }

    [HttpGet("{id}")]
    public ActionResult<ProductResponseDTO> GetProductById(Guid id)
    {
        var product = _repository.GetProductById(id);
        if (product == null)
            return NotFound("Product not found");

        var result = new ProductResponseDTO {
            Id = product.Id,
            Name = product.Name,
            SKU = product.SKU,
            Price = product.Price,
            MissingLetter = GetFirstMissingLetter(product.Name)
        };

        return Ok(result);
    }

    [HttpPost]
    public ActionResult<ProductResponseDTO> PostProduct([FromBody] ProductDTO product)
    {
        if (product.Price < 0)
            return BadRequest("Price must be greater than 0");

        return Ok(_repository.AddProduct(product));
    }

    static private char GetFirstMissingLetter(string name)
    {
        var lower = name.ToLower();

        for (char c = 'a'; c <= 'z'; c++)
        {
            if (!lower.Contains(c))
                return c;
        }

        return '_';
    }

}

