# Quiz scripts are course files. Copy them unchanged, and minify only
# the site's own JavaScript.
#
# al_folio_core prepends its own Terser generator after site plugins load,
# so this skip has to be installed later, in the after_init hook.
module SkipVendorTerser
  def generate(site)
    vendor_files = []

    site.static_files.clone.each do |sf|
      next unless vendor_javascript?(sf)

      site.static_files.delete(sf)
      vendor_files << sf
    end

    super

    vendor_files.each { |sf| site.static_files << sf }
  end

  def vendor_javascript?(static_file)
    return false unless static_file.kind_of?(Jekyll::StaticFile)

    path = static_file.path.to_s
    return false unless path.end_with?(".js")
    return false if path.end_with?(".min.js")

    path.include?("/_projects/")
  end
end

Jekyll::Hooks.register :site, :after_init do |_site|
  next unless defined?(Jekyll::Terser::TerserGenerator)

  generator = Jekyll::Terser::TerserGenerator
  generator.prepend(SkipVendorTerser) unless generator.ancestors.include?(SkipVendorTerser)
end
