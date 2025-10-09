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
        var addedProduct = _repository.AddProduct(product);

        if(addedProduct == null)
            return Conflict("Product with the same SKU already exists");

        return Ok(addedProduct);
    }

    [HttpPut("{id}")]
    public ActionResult<ProductResponseDTO> UpdateProduct(Guid id, [FromBody] ProductDTO newProduct)
    {
        try
        {
            var updatedProduct = _repository.UpdateProduct(id, newProduct);

            if (updatedProduct == null)
                return NotFound("Product not found");

            return Ok(updatedProduct);
        }
        catch (InvalidOperationException ex) when (ex.Message.Contains("SKU already exists"))
        {
            return BadRequest(ex.Message);
        }
    }



    [HttpDelete]
    public ActionResult<ProductResponseDTO> DeleteProduct(Guid productId)
    {
        var deletedProduct = _repository.DeleteProduct(productId);

        if (deletedProduct == null)
            return NotFound("Product not found");

        return Ok(deletedProduct);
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

