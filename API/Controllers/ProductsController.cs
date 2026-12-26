using API.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Mvc;
using API.Data;
using API.Extensions;
using API.RequestHelpers;

namespace API.Controllers
{
    // The server automatically injects the active database connection here(-Dependency Injection) so we can use it to access the database
    public class ProductsController(StoreContext context) : BaseApiController
    {

        [HttpGet]
        public async Task<ActionResult<List<Product>>> GetProducts([FromQuery] ProductParams productParams)// look for information about productParams in the query string of the URL, and bind it to the productParams parameter
        {
           var query = context.Products.Sort(productParams.OrderBy).Search(productParams.SearchTerm)
           .Filter(productParams.Brands, productParams.Types).AsQueryable();//Sorting, searching, and filtering products 
           var products = await PagedList<Product>.ToPagedList(query, productParams.PageNumber, productParams.PageSize);//Pagination
           //context.Products' means: "Go out to my real database, find the Products table, and let me query it!"
           // return await query.ToListAsync();//see the products seeded by DbInitializer.cs(only here goes to the database(await))
           Response.AddPaginationHeader(products.Metadata);//add the pagination metadata to the response headers
           return products;
        }
        [HttpGet("{id}")]//api/products/3
        public async Task<ActionResult<Product>> GetProduct(int id)
        {
            var product = await context.Products.FindAsync(id);
            if (product == null) return NotFound();
            return product;
        }

        [HttpGet("filters")]
        public async Task<ActionResult>GetFilters()
        {
            var brands = await context.Products.Select(x => x.Brand).Distinct().ToListAsync();
            var types = await context.Products.Select(x => x.Type).Distinct().ToListAsync();
            return Ok(new { Brands = brands, Types = types });
        }
    }
}