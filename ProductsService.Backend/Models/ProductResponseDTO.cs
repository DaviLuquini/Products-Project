using System.ComponentModel.DataAnnotations;

namespace ProductsService.Models
{
    public class ProductResponseDTO
    {
        public Guid Id { get; set; }

        public required string Name { get; set; }

        [Range(0.01, double.MaxValue)]
        public required decimal Price { get; set; }

        public required string SKU { get; set; }

        public char MissingLetter { get; set; }
    }
}
