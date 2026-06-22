using QRCoder;

namespace CogniFlow.Api.Helpers
{
    public class QrCodeHelper
    {
        public byte[] GenerateQrCode(string text)
        {
            var generator = new QRCodeGenerator();

            var data = generator.CreateQrCode(text, QRCodeGenerator.ECCLevel.Q);

            var qrCode = new PngByteQRCode(data);

            return qrCode.GetGraphic(20);
        }
    }
}